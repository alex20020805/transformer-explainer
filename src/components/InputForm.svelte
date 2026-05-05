<script lang="ts">
	import { abScenarios } from '~/constants/abScenarios';
	import {
		alpha,
		applyScenario,
		experimentRun,
		mdePercent,
		runSimulation,
		sampleSize,
		selectedScenarioId
	} from '~/store';
</script>

<!-- Top-bar controls: scenario selection resets defaults; alpha, MDE, and N directly update stores. -->
<div class="input-area" data-click="ab-input-area">
	<form class="input-form" data-click="ab-input-form" on:submit|preventDefault={runSimulation}>
		<div class="input-btn-group">
			<label class="select-wrap">
				<span class="sr-only">Examples</span>
				<select
					class="select-button"
					value={$selectedScenarioId}
					on:change={(event) => applyScenario((event.currentTarget as HTMLSelectElement).value)}
				>
					{#each abScenarios as scenario}
						<option value={scenario.id}>{scenario.name}</option>
					{/each}
				</select>
			</label>

			<div class="question-box">
				<span>{$experimentRun.scenario.businessQuestion}</span>
			</div>
		</div>

		<button class="simulate-button" type="submit">Run Test</button>
	</form>

	<div class="parameters" data-click="ab-parameters">
		<label class="parameter">
			<span>alpha</span>
			<input type="range" min="0.01" max="0.1" step="0.01" bind:value={$alpha} />
			<strong>{$alpha.toFixed(2)}</strong>
		</label>
		<label class="parameter">
			<span>MDE</span>
			<input type="range" min="1" max="12" step="1" bind:value={$mdePercent} />
			<strong>{$mdePercent}%</strong>
		</label>
		<label class="parameter n-control">
			<span>N</span>
			<input type="range" min="8000" max="100000" step="4000" bind:value={$sampleSize} />
			<strong>{Math.round($sampleSize / 1000)}k</strong>
		</label>
	</div>
</div>

<style lang="scss">
	.input-area {
		width: 100%;
		flex-shrink: 0;
		display: flex;
		gap: 1rem;
		padding-left: 1rem;
		padding-right: 1.25rem;
	}

	.input-form {
		width: 100%;
		flex: 1 0 0;
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.input-btn-group {
		flex: 1 0 0;
		display: flex;
		min-width: 0;
	}

	.select-wrap {
		flex-shrink: 0;
	}

	.select-button {
		height: 2.15rem;
		border: 1px solid theme('colors.gray.300');
		border-right: none;
		border-radius: 0.5rem 0 0 0.5rem;
		background: white;
		padding: 0 0.7rem;
		color: theme('colors.gray.700');
		font-size: 0.86rem;
		font-weight: 600;
	}

	.question-box {
		height: 2.15rem;
		flex: 1 1 auto;
		min-width: 0;
		display: flex;
		align-items: center;
		border: 1px solid theme('colors.gray.300');
		border-radius: 0 0.5rem 0.5rem 0;
		background: white;
		padding: 0 0.8rem;
		color: theme('colors.gray.700');
		font-size: 0.92rem;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.simulate-button {
		height: 2.15rem;
		padding: 0 0.85rem;
		border: 1px solid theme('colors.purple.300');
		border-radius: 0.5rem;
		background: white;
		color: theme('colors.purple.600');
		font-size: 0.9rem;
		font-weight: 700;
		box-shadow: 0 1px 4px rgba(124, 58, 237, 0.12);
	}

	.parameters {
		display: flex;
		gap: 1rem;
		align-items: center;
	}

	.parameter {
		display: grid;
		grid-template-columns: auto 4.8rem auto;
		gap: 0.35rem;
		align-items: center;
		color: theme('colors.gray.500');
		font-size: 0.84rem;
		white-space: nowrap;
	}

	.parameter span {
		font-weight: 700;
	}

	.parameter strong {
		min-width: 2.2rem;
		color: theme('colors.gray.600');
	}

	input[type='range'] {
		accent-color: theme('colors.purple.500');
	}
</style>
