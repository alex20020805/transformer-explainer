const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const erf = (x: number) => {
	const sign = x < 0 ? -1 : 1;
	const absolute = Math.abs(x);
	const a1 = 0.254829592;
	const a2 = -0.284496736;
	const a3 = 1.421413741;
	const a4 = -1.453152027;
	const a5 = 1.061405429;
	const p = 0.3275911;
	const t = 1 / (1 + p * absolute);
	const y =
		1 -
		(((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-absolute * absolute));
	return sign * y;
};

const normalCdf = (x: number) => 0.5 * (1 + erf(x / Math.sqrt(2)));

const zScoreForAlpha = (alpha: number) => {
	if (alpha <= 0.01) return 2.576;
	return 1.96;
};

const zScoreForPower = (power: number) => {
	if (power >= 0.9) return 1.282;
	return 0.842;
};

export const formatMetricValue = (value: number, format: MetricFormat) => {
	if (format === 'percent') {
		return `${(value * 100).toFixed(value < 0.1 ? 1 : 0)}%`;
	}

	if (format === 'currency') {
		return `$${value.toFixed(2)}`;
	}

	if (format === 'seconds') {
		return `${value.toFixed(1)}s`;
	}

	return value.toLocaleString();
};

export const computeExperimentRun = ({
	scenario,
	baselineRate,
	upliftPercent,
	dailyTraffic,
	runtimeDays
}: {
	scenario: ExperimentScenario;
	baselineRate: number;
	upliftPercent: number;
	dailyTraffic: number;
	runtimeDays: number;
}): ExperimentRun => {
	// This is the deterministic simulator/analysis cell for the app. It runs in the browser,
	// not on a backend, and turns the selected scenario plus controls into one experiment readout.
	const totalUsers = Math.max(2, Math.round(dailyTraffic * runtimeDays));
	const controlUsers = Math.floor(totalUsers / 2);
	const treatmentUsers = totalUsers - controlUsers;

	const controlRate = clamp(baselineRate, 0.001, 0.999);
	const treatmentRate = clamp(controlRate * (1 + upliftPercent / 100), 0.001, 0.999);
	const controlConversions = Math.round(controlUsers * controlRate);
	const treatmentConversions = Math.round(treatmentUsers * treatmentRate);

	const absoluteLift = treatmentRate - controlRate;
	const relativeLiftPercent = controlRate === 0 ? 0 : (absoluteLift / controlRate) * 100;
	const pooledRate = (controlConversions + treatmentConversions) / (controlUsers + treatmentUsers);
	const pooledSe = Math.sqrt(pooledRate * (1 - pooledRate) * (1 / controlUsers + 1 / treatmentUsers));
	const standardError = Math.sqrt(
		(controlRate * (1 - controlRate)) / controlUsers +
			(treatmentRate * (1 - treatmentRate)) / treatmentUsers
	);
	const zScore = pooledSe === 0 ? 0 : absoluteLift / pooledSe;
	const pValue = 2 * (1 - normalCdf(Math.abs(zScore)));
	const confidenceSpan = zScoreForAlpha(scenario.alpha) * standardError;
	const confidenceLow = absoluteLift - confidenceSpan;
	const confidenceHigh = absoluteLift + confidenceSpan;

	const mdeAbsolute = controlRate * (scenario.mdePercent / 100);
	const requiredSamplePerVariant = Math.ceil(
		(2 * controlRate * (1 - controlRate) * Math.pow(zScoreForAlpha(scenario.alpha) + zScoreForPower(scenario.power), 2)) /
			Math.pow(mdeAbsolute || 0.001, 2)
	);

	const metricResults: ExperimentMetricResult[] = scenario.metrics.map((metric) => {
		const controlValue = metric.role === 'primary' ? controlRate : metric.baselineValue;
		const relativeDeltaPercent =
			metric.role === 'primary' ? upliftPercent : metric.treatmentDeltaPercent;
		const treatmentValue = clamp(
			controlValue * (1 + relativeDeltaPercent / 100),
			metric.format === 'percent' ? 0.001 : 0,
			metric.format === 'percent' ? 0.999 : Number.MAX_SAFE_INTEGER
		);
		const directionAligned =
			metric.goodDirection === 'up' ? treatmentValue >= controlValue : treatmentValue <= controlValue;

		const status: ExperimentMetricResult['status'] =
			metric.role === 'guardrail' ? (directionAligned ? 'pass' : 'watch') : 'context';

		return {
			...metric,
			controlValue,
			treatmentValue,
			relativeLiftPercent: relativeDeltaPercent,
			status
		};
	});

	const guardrailHealthy = metricResults
		.filter((metric) => metric.role === 'guardrail')
		.every((metric) => metric.status === 'pass');
	const isSignificant = pValue < scenario.alpha;
	const isPracticallyMeaningful = Math.abs(relativeLiftPercent) >= scenario.mdePercent;

	let recommendation = 'Keep running or redesign the experiment before making a launch call.';
	if (isSignificant && isPracticallyMeaningful && guardrailHealthy) {
		recommendation = 'Ship the treatment: the primary metric moved enough, uncertainty is controlled, and guardrails are healthy.';
	} else if (!guardrailHealthy) {
		recommendation = 'Do not ship yet: the primary lift is outweighed by guardrail regressions.';
	} else if (isSignificant && !isPracticallyMeaningful) {
		recommendation = 'Treat this as statistically interesting but not decision-worthy without more impact.';
	}

	const dailySeries = Array.from({ length: runtimeDays }, (_, index) => {
		const day = index + 1;
		const controlUsersDay = Math.round((controlUsers / runtimeDays) * day);
		const treatmentUsersDay = Math.round((treatmentUsers / runtimeDays) * day);

		return {
			day,
			controlUsers: controlUsersDay,
			treatmentUsers: treatmentUsersDay,
			controlConversions: Math.round(controlUsersDay * controlRate),
			treatmentConversions: Math.round(treatmentUsersDay * treatmentRate)
		};
	});

	return {
		scenario,
		controlUsers,
		treatmentUsers,
		controlConversions,
		treatmentConversions,
		controlRate,
		treatmentRate,
		absoluteLift,
		relativeLiftPercent,
		standardError,
		confidenceLow,
		confidenceHigh,
		zScore,
		pValue,
		requiredSamplePerVariant,
		isSignificant,
		isPracticallyMeaningful,
		guardrailHealthy,
		recommendation,
		metricResults,
		dailySeries
	};
};
