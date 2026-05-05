# Data Scientist Codebase Guide

If you know A/B testing, read the repo as an experiment pipeline. The frontend is mostly a visual wrapper around a small deterministic simulator: scenario setup -> toolbar controls -> computed experiment run -> four visual modules -> recommendation.

## What Runs Where

This is a SvelteKit app. In practical terms, most of the active code runs in the browser. There is no separate backend service doing experiment analysis.

| Repo concept | A/B testing analogy | Where to look |
| --- | --- | --- |
| Scenario constants | Experiment design document and metric registry | `src/constants/abScenarios.ts` |
| Type definitions | Schema for experiment setup and outputs | `src/types/global.d.ts` |
| Store | Shared notebook state/current parameter values | `src/store/index.ts` |
| Derived store | Recomputed analysis result | `experimentRun` in `src/store/index.ts` |
| Utility function | Analysis cell that computes statistics and launch logic | `src/utils/abTest.ts` |
| Svelte components | Views of the same experiment result | `src/components/AB*.svelte` |
| Textbook pages | Guided lesson script and highlight selectors | `src/utils/textbookPages.ts` |
| Article | Long-form interview-prep reference copy | `src/components/article/Article.svelte` |

The active app is intentionally scoped to two prepared scenarios: New pricing model and Social media UI layout. Legacy transformer files still exist in the repository, but they are mostly inactive in this converted experience.

## A/B Testing Mental Model

`ExperimentScenario` is the design doc. It defines the business question, hypothesis, causal estimand, funnel stages, metric definitions, baseline rate, default uplift, alpha, power, MDE, and traffic.

`ExperimentMetric` is one row in the metric registry. Each metric declares its role (`primary`, `secondary`, or `guardrail`), good direction, baseline value, treatment delta, display format, and funnel stage.

`computeExperimentRun` is the simulated analysis cell. Given the selected scenario plus alpha/MDE/N/uplift controls, it computes control and treatment users, conversion rates, lift, p-value, confidence interval, required sample per variant, guardrail status, and the recommendation.

`experimentRun` is the current analysis result shared by the UI. When a user moves alpha, MDE, or N in the top bar, Svelte recomputes this derived store and every visual module reads the new result.

The four main visual modules are:

- `ABFunnelMetrics`: shows the user funnel and metric stack.
- `ABAssignmentSplit`: shows eligible users, assignment unit tradeoffs, and 50/50 routing.
- `ABHypothesisBell`: turns alpha, beta, power, MDE, and N into a visual intuition.
- `ABCIDecision`: shows confidence interval cases and the ship/hold recommendation.

## Frontend Translation Table

| Frontend term | Meaning for this project |
| --- | --- |
| Svelte component | A reusable chart, panel, toolbar, or page section. Think "visualization cell." |
| Prop | Input passed from a parent component to a child component. Similar to a function argument. |
| Store | Shared reactive variable. Components subscribe with a `$` prefix, such as `$experimentRun`. |
| Derived store | A computed value that updates when its inputs update. `experimentRun` is derived from scenario and control stores. |
| `$:` statement | Reactive calculation. It reruns whenever referenced values change. Similar to a notebook cell that depends on previous cells. |
| `{#each ...}` | Template loop for rendering arrays, like one metric pill per metric. |
| `bind:value` | Two-way UI binding. Moving a slider writes the new value into a store. |
| TypeScript type | The shape of valid data. It documents fields and lets checks catch missing or wrong fields. |
| SCSS/CSS | Styling only, unless a class name is referenced by textbook highlights. |

## Safe Editing Recipes

To change scenario defaults, edit `src/constants/abScenarios.ts`. Adjust fields like `defaultUpliftPercent`, `defaultDailyTraffic`, `mdePercent`, `alpha`, and `power`.

To add or change a metric, update the scenario's `metrics` array in `src/constants/abScenarios.ts`. Add one object with `id`, `name`, `role`, `definition`, `target`, `funnelStage`, `format`, `goodDirection`, `baselineValue`, and `treatmentDeltaPercent`.

To change the statistical calculation or launch recommendation, edit `src/utils/abTest.ts`. This is where p-values, confidence intervals, required sample size, practical significance, guardrail health, and recommendation text are computed.

To change top-bar controls, edit `src/components/InputForm.svelte` and the matching stores in `src/store/index.ts`. For example, changing the N slider range requires the input range and any default scenario traffic values to stay sensible together.

To change the guided lesson, edit `src/utils/textbookPages.ts`. Each page has lesson copy plus CSS selectors for highlighted canvas elements. If you rename a class in a component, update the matching selector here.

To change the long-form reference article, edit `src/components/article/Article.svelte`. Keep its copy consistent with scenario definitions and textbook pages.

## Contributor Checklist

Before opening a change, run:

```bash
npm run check
npm run build
```

For visual or copy changes, also inspect the app in a browser and confirm:

- the scenario selector swaps between both scenarios;
- alpha, MDE, and N update the visuals;
- primary, secondary, and guardrail colors still match metric roles;
- the bell curve still labels alpha, beta, power, MDE, and N clearly;
- confidence interval cases and the ship/hold card still match the computed recommendation;
- textbook highlights still point at the intended modules.
