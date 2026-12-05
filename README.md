# Flint Hills Dental

Flint Hills Dental is a static Astro site with a separate local appointment mock for development and CI.

## Setup

Use Node.js **24.23.0 LTS** (pinned in `.node-version`) and its bundled npm **11.21.3**.
Check both versions before installing dependencies. The public application requires no environment variables.

### Windows PowerShell

For first-time provisioning, download the official Windows ZIP for your architecture
(x64 or ARM64) from the [Node.js release archive](https://nodejs.org/en/download/archive/v24.23.0).
Compare its SHA-256 hash with the release's `SHASUMS256.txt`, then extract the ZIP
directly into `.node-runtime/` at the repository root. For example, on x64,
`node.exe` should be in `.node-runtime/node-v24.23.0-win-x64/`.

From the repository root in each fresh PowerShell session, run:

```powershell
& .\scripts\activate-node.ps1
node --version
npm.cmd --version
```

Run `npm.cmd ci` on first setup and when the lockfile changes. Start the development
server with `npm.cmd run dev`.

Activation validates both versions and updates `PATH` for the current process.
In Windows Codex sessions, activate in each new command process and set these
paths in that same process before running npm or Playwright. They keep the
caches inside the workspace.

```powershell
& .\scripts\activate-node.ps1
$env:npm_config_cache = Join-Path (Get-Location) '.npm-cache'
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location) '.npm-cache/playwright'
$env:ASTRO_TELEMETRY_DISABLED = '1'
```

### Other platforms

Activate or install the pinned Node.js distribution with your version manager,
then run:

```sh
node --version
npm --version
npm ci
npm run dev
```

## Commands

| Command                   | Purpose                                                                |
| ------------------------- | ---------------------------------------------------------------------- |
| `npm run dev`             | Start the Astro development server.                                    |
| `npm run build`           | Generate the static site in `dist/`.                                   |
| `npm run preview`         | Serve the generated site locally.                                      |
| `npm run check`           | Check Astro and TypeScript files.                                      |
| `npm run lint`            | Lint Astro and TypeScript files.                                       |
| `npm run format`          | Format application and tooling files with Prettier.                    |
| `npm run format:check`    | Verify formatting.                                                     |
| `npm run test:e2e`        | Run Chromium smoke tests against an existing production build.         |
| `npm run test:e2e:fresh`  | Build the static site and run Chromium smoke tests against it.         |
| `npm run build:mock`      | Build the private Node artifact in `dist-mock/`.                       |
| `npm run start:mock`      | Serve the built mock on `http://127.0.0.1:4322`.                       |
| `npm run test:mock:fresh` | Build the mock and run its API and Chromium tests with synthetic data. |

## Appointment mock

The public profile uses `npm run build` and serves `dist/`. Appointment sections display an inactive preview regardless of mock environment variables. Contact Us offers a callable clinic number, while Home, About Us and Services link to Contact Us.

Run the mock locally with the pinned runtime. Copy `.env.example` to the ignored `.env.mock` and set `APPOINTMENT_MOCK_RECIPIENT` to the development recipient documented in [the architecture](docs/architecture.md#minimal-delivery-and-safety-controls). A process environment value takes precedence over the file. The tests supply a synthetic recipient independently.

```sh
npm run build:mock
npm run start:mock
```

Open `http://127.0.0.1:4322` and use synthetic data only. The launcher binds to IPv4 loopback and accepts an optional `PORT`. The mock simulates acceptance in memory. Keep `dist-mock/` private. See the [API contract](docs/architecture.md#contract-and-user-states).

## Verification

```sh
npm ls --all
npm run check
npm run lint
npm run format:check
npx playwright install chromium
npm run test:e2e:fresh
npm run test:mock:fresh
```

Playwright uses the Chromium revision selected by the locked Playwright version.
The tests start their own previews on `127.0.0.1:4321` for the public artifact and `127.0.0.1:4322` for the mock. Leave those ports free.
On PowerShell, `npm.cmd` and `npx.cmd` can be used for these commands.
On supported Linux hosts that need browser libraries, use
`npx playwright install --with-deps chromium`.

For repeated runs against the same `dist/`, use `npm run test:e2e`.
Playwright writes its HTML report to `playwright-report/` and failed test
attachments to `test-results/`. CI uploads these directories on smoke-test failure
with seven-day retention.

The suite launches Chromium with sandboxing enabled. In a managed Windows Codex
session, ask for explicit approval for each browser command that must run outside
the Codex sandbox. See the [documented Windows procedure](docs/architecture.md#verification-tiers).

Save manual browser screenshots in `output/playwright/`. When approved visual
baselines are introduced, check them in alongside their Playwright visual specs
under `tests/`.

See the [route and 404 acceptance checks](docs/architecture.md#routes-and-shared-structure)
for the static preview's slashless-path behavior and pending production-host checks.

The [implementation plan](docs/implementation-plan.md) defines the phase
boundaries. See the [design system](docs/design-system.md) and
[open questions](docs/open-questions.md) for design evidence and release approvals.
