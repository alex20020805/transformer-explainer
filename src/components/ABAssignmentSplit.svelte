<script lang="ts">
	import { experimentRun } from '~/store';

	const units = [
		{ name: 'Cookie', fit: 'fast web tests', risk: 'fragile across devices' },
		{ name: 'Session', fit: 'short-lived UI changes', risk: 'can re-randomize users' },
		{ name: 'User', fit: 'durable product effects', risk: 'needs identity and holdout rules' }
	];
</script>

<!-- Assignment view: shows eligible traffic, unit-of-randomization tradeoffs, and 50/50 variants. -->
<section class="ab-step assignment-split">
	<div class="block-title">
		<span>Assignment Split</span>
		<button disabled>‹</button>
		<button disabled>›</button>
	</div>

	<div class="split-map">
		<div class="traffic-source">
			<span>Eligible users</span>
			<strong>{($experimentRun.controlUsers + $experimentRun.treatmentUsers).toLocaleString()}</strong>
		</div>

		<div class="unit-tree">
			{#each units as unit}
				<div class="unit-card" title={`${unit.fit}; ${unit.risk}`}>
					<strong>{unit.name}</strong>
					<span>{unit.fit}</span>
				</div>
			{/each}
		</div>

		<div class="variant-lanes">
			<div class="variant control">
				<span>Control</span>
				<strong>{$experimentRun.controlUsers.toLocaleString()}</strong>
			</div>
			<div class="variant treatment">
				<span>Treatment</span>
				<strong>{$experimentRun.treatmentUsers.toLocaleString()}</strong>
			</div>
		</div>
	</div>
</section>

<style lang="scss">
	.ab-step {
		position: relative;
		height: 100%;
		padding-top: var(--title-height);
		z-index: 1;
	}

	.block-title {
		position: absolute;
		top: 1rem;
		left: 0;
		right: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 0.4rem;
		color: theme('colors.gray.400');
		font-size: 1.05rem;
		font-weight: 600;
	}

	.block-title button {
		width: 1.3rem;
		height: 1.3rem;
		border: 1px solid theme('colors.gray.200');
		border-radius: 0.25rem;
		color: theme('colors.gray.300');
	}

	.split-map {
		height: 100%;
		display: grid;
		grid-template-columns: 1fr 1.7fr 1fr;
		gap: 1rem;
		align-items: center;
	}

	.traffic-source,
	.variant {
		display: grid;
		place-items: center;
		gap: 0.2rem;
		min-height: 5.8rem;
		border-radius: 0.5rem;
		background: rgba(255, 255, 255, 0.62);
		border: 1px solid theme('colors.gray.100');
		color: theme('colors.gray.500');
		box-shadow: 0 8px 25px rgba(15, 23, 42, 0.04);
	}

	.traffic-source strong,
	.variant strong {
		color: theme('colors.gray.600');
		font-size: 1.05rem;
	}

	.unit-tree {
		display: grid;
		gap: 0.65rem;
	}

	.unit-card {
		display: grid;
		gap: 0.2rem;
		padding: 0.65rem 0.8rem;
		border-radius: 0.45rem;
		background: rgba(255, 255, 255, 0.7);
		border: 1px solid theme('colors.blue.100');
		box-shadow: 0 8px 18px rgba(59, 130, 246, 0.05);
	}

	.unit-card strong {
		color: theme('colors.blue.600');
	}

	.unit-card span {
		font-size: 0.75rem;
		color: theme('colors.gray.400');
	}

	.variant-lanes {
		display: grid;
		gap: 0.8rem;
	}

	.variant.control {
		background: rgba(229, 231, 235, 0.55);
	}

	.variant.treatment {
		background: rgba(219, 234, 254, 0.72);
	}
</style>
