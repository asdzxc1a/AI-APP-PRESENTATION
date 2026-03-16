# Testing Strategy

## Goal

Every finished milestone should leave behind proof, not just code.

## Current test layers

1. Fixture tests
   Validate that the source-backed parity fixtures still encode the intended screen set and workflow structure.

2. Shell and component tests
   Validate the workspace shell, stage navigation, and reusable UI surfaces.

3. Route smoke tests
   Validate that each first-parity route renders the expected source-backed content.

4. Verification commands
   Run:
   - `npm test`
   - `npm run typecheck`
   - `npm run build`

## Definition of done for each future milestone

- add or update tests first when introducing new behavior
- run the affected test and watch it fail
- implement the minimal change
- rerun the test and make it pass
- rerun full verification before claiming the milestone is complete

## Next test layers to add

- Playwright parity checks for route navigation and major screens
- contract tests for workspace, artifact, run, and mission schemas
- server-side tests for persistence and workflow orchestration
