<script lang="ts">
	import { experimentRun } from '~/store';
	import { formatMetricValue } from '~/utils/abTest';

	$: cases = [
		{
			label: 'Clear ship',
			left: 70,
			right: 95,
			point: 84,
			active: $experimentRun.isSignificant && $experimentRun.isPracticallyMeaningful && $experimentRun.guardrailHealthy
		},
		{ label: 'Not enough evidence', left: 36, right: 76, point: 55, active: !$experimentRun.isSignificant },
		{ label: 'Too small to matter', left: 58, right: 74, point: 66, active: $experimentRun.isSignificant && !$experimentRun.isPracticallyMeaningful },
		{ label: 'Guardrail risk', left: 64, right: 94, point: 80, active: !$experimentRun.guardrailHealthy }
	];
</script>

<!-- Decision view: summarizes confidence interval interpretation, practical significance, and guardrails. -->
<section class="ab-step ci-decision">
	<div class="title">
		<span>Confidence Interval Cases</span>
		<span class="zoom">⌕</span>
	</div>

	<div class="result-summary">
		<strong>{formatMetricValue($experimentRun.confidenceLow, 'percent')} to {formatMetricValue($experimentRun.confidenceHigh, 'percent')}</strong>
		<span>Observed lift {$experimentRun.relativeLiftPercent.toFixed(1)}%</span>
	</div>

	<div class="ci-list">
		{#each cases as item}
			<div class="ci-case" class:active={item.active}>
				<span>{item.label}</span>
				<div class="ci-track">
					<div class="zero-line"></div>
					<div class="mde-line"></div>
					<div class="interval" style={`left:${item.left}%;width:${item.right - item.left}%`}></div>
					<div class="point" style={`left:${item.point}%`}></div>
				</div>
			</div>
		{/each}
	</div>

	<div class="ship-card" class:ship={$experimentRun.isSignificant && $experimentRun.isPracticallyMeaningful && $experimentRun.guardrailHealthy}>
		<strong>{$experimentRun.isSignificant && $experimentRun.isPracticallyMeaningful && $experimentRun.guardrailHealthy ? 'Ship' : 'Hold'}</strong>
		<span>{$experimentRun.recommendation}</span>
	</div>
</section>

<style lang="scss">
	.ab-step {
		position: relative;
		height: 100%;
		padding-top: var(--title-height);
		z-index: 1;
	}

	.title {
		position: absolute;
		top: 1.2rem;
		left: 0;
		right: 0;
		text-align: center;
		color: theme('colors.gray.400');
		font-size: 1.05rem;
		font-weight: 600;
	}

	.result-summary {
		display: grid;
		gap: 0.15rem;
		margin: 0 auto 1.2rem;
		width: 13rem;
		text-align: right;
		color: theme('colors.gray.400');
	}

	.result-summary strong {
		color: theme('colors.purple.600');
		font-size: 1rem;
	}

	.result-summary span {
		font-size: 0.75rem;
	}

	.ci-list {
		display: grid;
		gap: 1rem;
	}

	.ci-case {
		display: grid;
		grid-template-columns: 6.2rem 1fr;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.78rem;
		color: theme('colors.gray.400');
	}

	.ci-case.active span {
		color: theme('colors.purple.600');
		font-weight: 700;
	}

	.ci-track {
		position: relative;
		height: 1.2rem;
	}

	.zero-line,
	.mde-line {
		position: absolute;
		top: -0.25rem;
		bottom: -0.25rem;
		width: 1px;
		background: theme('colors.gray.300');
	}

	.zero-line {
		left: 45%;
	}

	.mde-line {
		left: 64%;
		background: theme('colors.blue.400');
	}

	.interval {
		position: absolute;
		top: 0.48rem;
		height: 3px;
		background: theme('colors.purple.500');
	}

	.point {
		position: absolute;
		top: 0.23rem;
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 999px;
		background: theme('colors.purple.700');
		transform: translateX(-50%);
	}

	.ship-card {
		margin-top: 1.6rem;
		padding: 0.8rem;
		border-radius: 0.45rem;
		background: rgba(255, 255, 255, 0.68);
		border: 1px solid theme('colors.gray.200');
		color: theme('colors.gray.500');
		display: grid;
		gap: 0.3rem;
	}

	.ship-card.ship {
		border-color: theme('colors.purple.200');
		background: rgba(245, 243, 255, 0.85);
	}

	.ship-card strong {
		color: theme('colors.purple.600');
	}

	.ship-card span {
		font-size: 0.76rem;
		line-height: 1.35;
	}
</style>
