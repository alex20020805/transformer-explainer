# A/B Test Explainer

This repository is a SvelteKit single-page explainer for A/B testing interview prep. It keeps the visual language of the original Transformer Explainer, but the active experience now teaches experiment design, metric choice, assignment, uncertainty, and launch decisions through two prepared scenarios:

- New pricing model
- Social media UI layout

The top bar is the main control surface. Choose a scenario, read the experiment question, run the test, and adjust alpha, MDE, and N. The canvas then updates four A/B testing modules: funnel and metric stack, assignment split, null vs alternative intuition, and confidence interval decision readout.

## For Data Scientists

If you know A/B testing but are newer to SvelteKit, start with [docs/data-scientist-codebase-guide.md](docs/data-scientist-codebase-guide.md). It explains the codebase as an experiment pipeline, maps frontend concepts to data-science concepts, and points to the safest files to edit.

The short version:

- `src/constants/abScenarios.ts` is the scenario and metric source of truth.
- `src/utils/abTest.ts` computes the deterministic simulated experiment result.
- `src/store/index.ts` connects toolbar controls to the derived experiment run.
- `src/components/AB*.svelte` renders the active visual modules.
- `src/utils/textbookPages.ts` scripts the guided lesson and canvas highlights.

Legacy transformer components and model assets may still exist as visual reference material, but they are not part of the active A/B testing experience unless deliberately reintroduced.

## How To Run Locally

Install dependencies:

```bash
npm install
```

If local Node tooling is too old, use the bundled workspace runtime:

```bash
PATH=/Users/neifang/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm install
```

Start the development server:

```bash
npm run dev
```

Then open the local URL printed by Vite, usually http://localhost:5173.

## Validation

Run Svelte checks:

```bash
npm run check
```

Verify the production build:

```bash
npm run build
```

If Node compatibility errors appear, retry with the bundled runtime:

```bash
PATH=/Users/neifang/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run check
PATH=/Users/neifang/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run build
```

For UI changes, also inspect the app in a browser. Check the scenario selector, alpha/MDE/N controls, metric role colors, textbook highlights, bell-curve labels, and confidence interval decision readout.

## Credits

This project was adapted from the original [Transformer Explainer](https://github.com/poloclub/transformer-explainer), created by Aeree Cho, Grace C. Kim, Alexander Karpekov, Alec Helbling, Zijie J. Wang, Seongmin Lee, Benjamin Hoover, and Duen Horng Chau at Georgia Tech.

## License

The software is available under the MIT License.
