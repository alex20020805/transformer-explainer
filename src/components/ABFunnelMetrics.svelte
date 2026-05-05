<script lang="ts">
	import { experimentRun } from '~/store';
	import { formatMetricValue } from '~/utils/abTest';

	const roleLabels: Record<MetricRole, string> = {
		primary: 'Primary',
		secondary: 'Secondary',
		guardrail: 'Guardrail'
	};
</script>

<!-- Funnel and metric registry view: renders scenario funnel stages and computed metric results. -->
<section class="ab-step funnel-metrics">
	<div class="title">
		<span class="title-text">User Funnel</span>
		<span class="zoom">⌕</span>
	</div>

	<div class="funnel-stack">
		{#each $experimentRun.scenario.funnelStages as stage, index}
			<div class="funnel-row" class:decision={stage === $experimentRun.scenario.decisionPoint}>
				<span class="stage-index">{index + 1}</span>
				<span>{stage}</span>
			</div>
		{/each}
	</div>

	<div class="metric-stack">
		{#each $experimentRun.metricResults as metric}
			<button class={`metric-pill ${metric.role}`} title={`${metric.name}: ${metric.definition}`}>
				<span class="role-dot"></span>
				<span class="metric-copy">
					<strong>{metric.name}</strong>
					<small>{roleLabels[metric.role]} · {formatMetricValue(metric.controlValue, metric.format)}</small>
				</span>
			</button>
		{/each}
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

	.zoom {
		font-size: 0.9rem;
		color: theme('colors.gray.300');
	}

	.funnel-stack {
		display: grid;
		gap: 0.45rem;
		margin: 0 auto 1rem;
		width: 12rem;
	}

	.funnel-row {
		display: grid;
		grid-template-columns: 1.6rem 1fr;
		align-items: center;
		gap: 0.45rem;
		min-height: var(--vector-height);
		color: theme('colors.gray.500');
		font-size: 0.88rem;
	}

	.stage-index {
		display: grid;
		place-items: center;
		width: 1.25rem;
		height: 1.25rem;
		border-radius: 0.25rem;
		background: theme('colors.gray.200');
		color: theme('colors.gray.500');
		font-size: 0.72rem;
	}

	.funnel-row.decision .stage-index {
		background: theme('colors.blue.100');
		color: theme('colors.blue.700');
	}

	.metric-stack {
		display: grid;
		gap: 0.45rem;
		max-height: calc(100% - 13rem);
		overflow: auto;
		padding-right: 0.2rem;
	}

	.metric-pill {
		display: grid;
		grid-template-columns: 0.45rem 1fr;
		gap: 0.45rem;
		align-items: center;
		padding: 0.45rem 0.5rem;
		border: 1px solid transparent;
		background: rgba(255, 255, 255, 0.72);
		border-radius: 0.35rem;
		text-align: left;
		color: theme('colors.gray.600');
		box-shadow: 0 1px 6px rgba(15, 23, 42, 0.03);
	}

	.role-dot {
		width: 0.45rem;
		height: 100%;
		min-height: 1.8rem;
		border-radius: 999px;
		background: theme('colors.gray.300');
	}

	.metric-pill.primary .role-dot {
		background: theme('colors.purple.500');
	}

	.metric-pill.secondary .role-dot {
		background: theme('colors.teal.400');
	}

	.metric-pill.guardrail .role-dot {
		background: theme('colors.amber.400');
	}

	.metric-copy {
		display: grid;
		line-height: 1.1;
	}

	.metric-copy strong {
		font-size: 0.78rem;
		color: theme('colors.gray.600');
	}

	.metric-copy small {
		margin-top: 0.18rem;
		font-size: 0.68rem;
		color: theme('colors.gray.400');
	}
</style>
