<script lang="ts">
	import { experimentRun, runNonce } from '~/store';

	$: phase = $runNonce % 2;
</script>

<!-- Soft flow backdrop: metric roles drive the colored paths behind the experiment pipeline. -->
<svg class="ab-flow-bg" viewBox="0 0 1400 620" preserveAspectRatio="none" aria-hidden="true">
	<defs>
		<linearGradient id="primaryFlow" x1="0" x2="1">
			<stop offset="0%" stop-color="#dbeafe" stop-opacity="0.55" />
			<stop offset="50%" stop-color="#c7d2fe" stop-opacity="0.35" />
			<stop offset="100%" stop-color="#bfdbfe" stop-opacity="0.5" />
		</linearGradient>
		<linearGradient id="secondaryFlow" x1="0" x2="1">
			<stop offset="0%" stop-color="#ccfbf1" stop-opacity="0.44" />
			<stop offset="100%" stop-color="#dbeafe" stop-opacity="0.18" />
		</linearGradient>
		<linearGradient id="guardrailFlow" x1="0" x2="1">
			<stop offset="0%" stop-color="#fde68a" stop-opacity="0.36" />
			<stop offset="100%" stop-color="#fecaca" stop-opacity="0.22" />
		</linearGradient>
	</defs>

	{#each $experimentRun.metricResults.slice(0, 8) as metric, index}
		<path
			class:pulse={phase === index % 2}
			d={`M 110 ${108 + index * 44} C 330 ${95 + index * 30}, 390 ${250 - index * 12}, 560 ${250}
				S 795 ${250 + index * 8}, 930 ${255}
				S 1130 ${125 + index * 38}, 1280 ${130 + index * 36}`}
			fill="none"
			stroke={metric.role === 'primary'
				? 'url(#primaryFlow)'
				: metric.role === 'secondary'
					? 'url(#secondaryFlow)'
					: 'url(#guardrailFlow)'}
			stroke-width={metric.role === 'primary' ? 36 : 22}
			stroke-linecap="round"
		/>
	{/each}
</svg>

<style lang="scss">
	.ab-flow-bg {
		position: absolute;
		inset: 3.5rem 2rem 2rem 2rem;
		width: calc(100% - 4rem);
		height: calc(100% - 6rem);
		pointer-events: none;
		opacity: 0.82;
		filter: blur(0.1px);
	}

	path {
		transition: opacity 0.4s ease;
		opacity: 0.8;
	}

	path.pulse {
		opacity: 1;
	}
</style>
