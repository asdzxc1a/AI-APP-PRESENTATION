# Cook Clone Build Target

This folder is reserved for the implementation of the Cook clone.

## Build objective

Create an evidence-backed high-fidelity clone of the app shown in the Cook.ai demo video.

## Build rules

- treat `agents/cook_clone_build_team/source_of_truth.md` as the implementation baseline
- preserve stage-based workflows
- preserve workspace, artifact, run, and mission concepts
- do not implement unsafe autonomous writes without explicit approval gates
- optimize for visible parity first, backend ambition second

## Recommended first milestone

Build the visible shell and core flow states first:

- app shell
- workspace switch and creation
- `Truth`, `Offer`, `Attention`, `Launch / Ops` navigation
- research screen
- offer screens
- landing-page preview
- white-label settings
- campaign table
- mission setup screen

## Suggested structure

- `apps/web` for the frontend app
- `packages/ui` for shared Cook clone UI primitives
- `packages/contracts` for API and artifact schemas
- `packages/prompts` for LLM task prompts
- `packages/workflows` for run and mission orchestration logic
- `packages/parity-spec` for screen and flow parity fixtures
