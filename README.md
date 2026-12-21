# TestMu AI SDK: Playwright Test sample

Run a Playwright Test suite on TestMu AI with [`@testmuai/sdk`](https://www.npmjs.com/package/@testmuai/sdk), without changing your tests. Each spec file runs in its own session, and every test is reported separately with its status, tags, retries, video and logs.

> The SDK is in beta. Feedback is welcome.

## Prerequisites

- Node.js 20 or later
- A TestMu AI account: your username and access key are in your account settings

## Setup

```bash
git clone https://github.com/LambdaTest/testmuai-sdk-playwright-sample.git
cd testmuai-sdk-playwright-sample
npm install
```

Set your credentials:

```bash
# macOS / Linux
export LT_USERNAME="<your username>"
export LT_ACCESS_KEY="<your access key>"

# Windows (PowerShell)
$env:LT_USERNAME="<your username>"
$env:LT_ACCESS_KEY="<your access key>"
```

## Run

Put `testmuai` in front of your usual Playwright command:

```bash
npx testmuai playwright test
```

This runs on Chrome on Windows 11, as set in `testmuai.yml`. `npm test` does the same.

Any `playwright test` option works, for example:

```bash
npx testmuai playwright test --grep @smoke
npx testmuai playwright test tests/todo.spec.ts --workers 2
```

An Android real device uses `testmuai.android.yml`:

```bash
# macOS / Linux
TESTMUAI_CONFIG=testmuai.android.yml npx testmuai playwright test

# Windows (PowerShell)
$env:TESTMUAI_CONFIG="testmuai.android.yml"; npx testmuai playwright test
```

To run locally without TestMu AI, use `npx playwright test` (needs `npx playwright install` first).

## How it works

| File | Purpose |
| --- | --- |
| `testmuai.yml` | Credentials, build name, capabilities and desktop platforms |
| `testmuai.android.yml` | The same for an Android real device |
| `playwright.config.ts` | A standard Playwright config; its `chromium` project runs on Chrome and Android |
| `tests/` | Example specs with `describe` blocks, `beforeEach` hooks, steps and tags |

The `testmuai` command wraps `playwright test`: it connects each project to the matching TestMu AI platform and reports every test to the build. A local run gets its own build; on CI, all shards of the same pipeline run share one build. Tags such as `@smoke` and `@regression` show on each test.

## Real devices

Use `@playwright/test` 1.57.x, which this project pins. `deviceName` accepts a regular expression, so `"Pixel.*"` picks any available Pixel on the given Android version.

iOS (Safari) runs through a `webkit` project. Add one to `playwright.config.ts` and point a config file at an iPhone:

```ts
{ name: 'webkit', use: { ...devices['Desktop Safari'] } },
```

```yaml
platforms:
  - platformName: ios
    deviceName: "iPhone.*"
    platformVersion: "18"
```

## Learn more

- [`@testmuai/sdk` on npm](https://www.npmjs.com/package/@testmuai/sdk): full configuration reference, tunnel for local sites, CI usage
- [Playwright Test documentation](https://playwright.dev/docs/intro)
