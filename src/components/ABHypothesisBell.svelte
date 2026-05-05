<script lang="ts">
	import { alpha, experimentRun, mdePercent, sampleSize } from '~/store';

	const normalPath = (mean: number, sigma: number) => {
		const points = Array.from({ length: 81 }, (_, index) => {
			const x = -4 + index * 0.1;
			const y = Math.exp(-Math.pow(x - mean, 2) / (2 * sigma * sigma));
			return `${80 + ((x + 4) / 8) * 360},${190 - y * 118}`;
		});
		return `M ${points.join(' L ')}`;
	};

	$: sigma = Math.max(0.62, 1.55 - Math.min($sampleSize, 100000) / 95000);
	$: effectX = Math.min(2.6, Math.max(0.7, $mdePercent / 4));
	$: thresholdX = 0.95 + (0.05 - $alpha) * 7;
	$: nullCurve = normalPath(0, sigma);
	$: altCurve = normalPath(effectX, sigma);
	$: xScale = (x: number) => 80 + ((x + 4) / 8) * 360;
	$: thresholdPx = xScale(thresholdX);
	$: mdePx = xScale(effectX);
</script>

<!-- Hypothesis intuition view: maps alpha, MDE, and N controls to simplified null/alternative curves. -->
<section class="ab-step hypothesis-bell">
	<div class="title">
		<span>Null vs Alternative Hypothesis</span>
	</div>

	<svg class="bell-chart" viewBox="0 0 520 240" role="img" aria-label="Null versus alternative bell curve with alpha beta power and MDE labels">
		<line x1="54" y1="190" x2="468" y2="190" class="axis" />
		<path d={nullCurve} class="curve null" />
		<path d={altCurve} class="curve alt" />

		<path
			d={`M ${thresholdPx} 190 L ${thresholdPx} 92 C ${thresholdPx + 32} 108, ${thresholdPx + 56} 142, 448 190 Z`}
			class="alpha-region"
		/>
		<path
			d={`M 80 190 C ${thresholdPx - 70} 178, ${thresholdPx - 44} 114, ${thresholdPx} 100 L ${thresholdPx} 190 Z`}
			class="beta-region"
		/>
		<path
			d={`M ${thresholdPx} 190 C ${thresholdPx + 56} 88, ${mdePx + 80} 78, 448 190 Z`}
			class="power-region"
		/>

		<line x1={thresholdPx} y1="52" x2={thresholdPx} y2="194" class="threshold" />
		<line x1={xScale(0)} y1="190" x2={mdePx} y2="190" class="mde-line" />
		<line x1={xScale(0)} y1="184" x2={xScale(0)} y2="198" class="tick" />
		<line x1={mdePx} y1="184" x2={mdePx} y2="198" class="tick" />

		<text x={xScale(0) - 4} y="214" class="axis-label">0</text>
		<text x={mdePx - 12} y="214" class="axis-label">MDE</text>
		<text x={thresholdPx + 6} y="62" class="threshold-label">decision boundary</text>
		<text x={thresholdPx + 22} y="112" class="alpha-label">alpha</text>
		<text x={thresholdPx - 76} y="133" class="beta-label">beta</text>
		<text x={thresholdPx + 66} y="150" class="power-label">power = 1 - beta</text>
		<text x={xScale(effectX) - 45} y="42" class="alt-label">alternative</text>
		<text x={xScale(0) - 18} y="42" class="null-label">null</text>
		<text x="72" y="232" class="n-label">N narrows both curves: {$sampleSize.toLocaleString()}</text>
	</svg>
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

	.bell-chart {
		width: 100%;
		height: 100%;
		max-height: 23rem;
		margin-top: 1rem;
	}

	.axis,
	.tick {
		stroke: theme('colors.gray.300');
		stroke-width: 1.4;
	}

	.curve {
		fill: none;
		stroke-width: 3;
	}

	.null {
		stroke: theme('colors.gray.500');
	}

	.alt {
		stroke: theme('colors.purple.600');
	}

	.alpha-region {
		fill: rgba(239, 68, 68, 0.18);
	}

	.beta-region {
		fill: rgba(245, 158, 11, 0.16);
	}

	.power-region {
		fill: rgba(124, 58, 237, 0.14);
	}

	.threshold {
		stroke: theme('colors.blue.500');
		stroke-width: 1.5;
		stroke-dasharray: 7 6;
	}

	.mde-line {
		stroke: theme('colors.blue.600');
		stroke-width: 2;
	}

	text {
		font-size: 12px;
		fill: theme('colors.gray.500');
	}

	.alpha-label {
		fill: theme('colors.red.500');
		font-weight: 700;
	}

	.beta-label {
		fill: theme('colors.amber.600');
		font-weight: 700;
	}

	.power-label,
	.alt-label {
		fill: theme('colors.purple.600');
		font-weight: 700;
	}

	.null-label,
	.n-label {
		fill: theme('colors.gray.500');
	}
</style>
