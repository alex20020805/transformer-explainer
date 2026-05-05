import { derived, readable, writable } from 'svelte/store';
import tailwindConfig from '../../tailwind.config';
import resolveConfig from 'tailwindcss/resolveConfig';
import { abScenarios } from '~/constants/abScenarios';
import { computeExperimentRun } from '~/utils/abTest';

const { theme } = resolveConfig(tailwindConfig);
const initialScenario = abScenarios[0];

export const textbookCurrentPage = writable<number>(0);
export const textbookPreviousPage = writable<number>(-1);
export const textbookCurrentPageId = writable<string>('setup-metrics');
export const textbookPreviousPageId = writable<string>('');
export const isTextbookOpen = writable<boolean>(true);

export const isLoaded = writable(false);
export const userId = writable<string | null>(null);
export const isMobile = readable(false, (set) => {
	if (typeof window !== 'undefined') {
		set(/android|iphone|ipad|ipod/i.test(navigator.userAgent.toLowerCase()));
	}
	return () => {};
});

export const rootRem = 16;
export const predictedColor = theme.colors.purple[600];
export const vectorHeight = writable(24);

export const expandedBlock = writable<ExpandedBlock>({ id: null });
export const isExpandOrCollapseRunning = writable(false);

export const selectedScenarioId = writable<string>(initialScenario.id);
export const alpha = writable<number>(initialScenario.alpha);
export const mdePercent = writable<number>(initialScenario.mdePercent);
export const sampleSize = writable<number>(initialScenario.defaultDailyTraffic);
export const upliftPercent = writable<number>(initialScenario.defaultUpliftPercent);
export const simulatorStage = writable<string>('setup-metrics');
export const runNonce = writable<number>(0);

// Stores are the shared reactive state for the app. Toolbar controls write to these values,
// and the visual modules read the derived experimentRun below.
export const selectedScenario = derived(selectedScenarioId, ($selectedScenarioId) => {
	return abScenarios.find((scenario) => scenario.id === $selectedScenarioId) ?? initialScenario;
});

export const experimentRun = derived(
	[selectedScenario, alpha, mdePercent, sampleSize, upliftPercent],
	([$selectedScenario, $alpha, $mdePercent, $sampleSize, $upliftPercent]) => {
		return computeExperimentRun({
			scenario: {
				...$selectedScenario,
				alpha: $alpha,
				mdePercent: $mdePercent
			},
			baselineRate: $selectedScenario.baselineRate,
			upliftPercent: $upliftPercent,
			dailyTraffic: $sampleSize,
			runtimeDays: 1
		});
	}
);

export function applyScenario(scenarioId: string) {
	const scenario = abScenarios.find((candidate) => candidate.id === scenarioId) ?? initialScenario;
	selectedScenarioId.set(scenario.id);
	alpha.set(scenario.alpha);
	mdePercent.set(scenario.mdePercent);
	sampleSize.set(scenario.defaultDailyTraffic);
	upliftPercent.set(scenario.defaultUpliftPercent);
}

export function runSimulation() {
	runNonce.update((value) => value + 1);
}
