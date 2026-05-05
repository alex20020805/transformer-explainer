<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import classNames from 'classnames';
	import ABAssignmentSplit from '~/components/ABAssignmentSplit.svelte';
	import ABCIDecision from '~/components/ABCIDecision.svelte';
	import ABFlowBackground from '~/components/ABFlowBackground.svelte';
	import ABFunnelMetrics from '~/components/ABFunnelMetrics.svelte';
	import ABHypothesisBell from '~/components/ABHypothesisBell.svelte';
	import Textbook from '~/components/textbook/Textbook.svelte';
	import {
		expandedBlock,
		isMobile,
		isTextbookOpen,
		rootRem,
		sampleSize,
		vectorHeight
	} from '~/store';

	let active = false;
	let vizHeight = 0;
	let titleHeight = rootRem * 5;

	onMount(() => {
		active = true;
	});

	$: vectorHeight.set(Math.min(Math.max((vizHeight - titleHeight) / 12, 12), 30));
</script>

<!-- Canvas composition: these four A/B modules all read the same experimentRun store. -->
<div
	class:active
	class="main-section h-full w-full"
	style={`--vector-height: ${$vectorHeight}px;--title-height: ${titleHeight}px;--content-height:${vizHeight - titleHeight}px;`}
>
	{#if !!$expandedBlock.id}
		<div
			class={classNames('dim', `${$expandedBlock.id || ''}`)}
			transition:fade={{ duration: 100 }}
		></div>
		<div
			class={classNames('dim-partial left', `${$expandedBlock.id || ''}`)}
			transition:fade={{ duration: 100 }}
		></div>
		<div
			class={classNames('dim-partial right', `${$expandedBlock.id || ''}`)}
			transition:fade={{ duration: 100 }}
		></div>
	{/if}

	<ABFlowBackground />

	<div class="nodes resize-watch">
		<div class="steps" class:expanded={!!$expandedBlock.id} bind:offsetHeight={vizHeight}>
			<ABFunnelMetrics />
			<div class="blocks relative">
				<div class="transformer-bounding-title">
					<span>Experiment Design</span>
					<button disabled>Split unit: user / session / cookie</button>
				</div>
				<div class="transformer-bounding"></div>
				<div class="block-steps main">
					<ABAssignmentSplit />
					<ABHypothesisBell />
				</div>
				<div class="n-note">N = {$sampleSize.toLocaleString()} users</div>
			</div>
			<div class="subsequent-placeholder">
				<span>Readout</span>
				<strong>CI cases</strong>
			</div>
			<ABCIDecision />
		</div>
		{#if !$isMobile}
			<Textbook showTextCard={$isTextbookOpen} />
		{/if}
	</div>
</div>

<style lang="scss">
	.main-section {
		opacity: 0;
		position: relative;
		background: linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(250, 252, 255, 1));

		&.active {
			opacity: 1;
		}
	}

	.nodes {
		height: 100%;
		width: 100%;
		padding: 1rem 0 3rem 0;
		position: relative;
	}

	.steps {
		position: relative;
		width: 100%;
		height: 100%;
		display: grid;
		grid-template-columns: 1.05fr 3.3fr 0.42fr 0.9fr;
		column-gap: 1.2rem;
		padding: 0 2.1rem;
	}

	.blocks {
		height: 100%;
		padding-top: 0.1rem;
	}

	.block-steps {
		position: relative;
		height: 100%;
		display: grid;
		grid-template-columns: 1.05fr 1fr;
		gap: 1.15rem;
	}

	.transformer-bounding-title {
		position: absolute;
		top: 1.05rem;
		left: 0;
		right: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 0.55rem;
		color: theme('colors.gray.400');
		font-size: 1rem;
		font-weight: 600;
		z-index: 2;
	}

	.transformer-bounding-title button {
		font-size: 0.72rem;
		border: 1px solid theme('colors.gray.200');
		border-radius: 0.35rem;
		padding: 0.18rem 0.4rem;
		color: theme('colors.gray.400');
		background: rgba(255, 255, 255, 0.72);
	}

	.transformer-bounding {
		position: absolute;
		left: -0.8rem;
		right: -0.8rem;
		top: 3.6rem;
		bottom: 0.7rem;
		border: 1px dashed rgba(148, 163, 184, 0.22);
		border-radius: 1rem;
		pointer-events: none;
	}

	.subsequent-placeholder {
		height: 100%;
		padding-top: var(--title-height);
		display: grid;
		place-items: center;
		text-align: center;
		color: theme('colors.gray.400');
		font-size: 0.85rem;
	}

	.subsequent-placeholder strong {
		display: block;
		margin-top: 0.2rem;
		color: theme('colors.gray.500');
		font-size: 0.78rem;
	}

	.n-note {
		position: absolute;
		right: 0;
		bottom: 0.7rem;
		color: theme('colors.gray.400');
		font-size: 0.78rem;
	}

	.dim {
		position: fixed;
		inset: 0;
		z-index: $DIM_INDEX;
		pointer-events: none;
		background: rgba(255, 255, 255, 0.62);
	}

	.dim-partial {
		display: none;
	}
</style>
