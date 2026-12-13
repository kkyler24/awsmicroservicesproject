# Estimator tests

[`estimate.test.mjs`](estimate.test.mjs) tests the browser demo's [pricing function](../docs/estimate.mjs) without starting Flask or opening a browser.

- Checks that changing the market or square footage changes the estimate as expected.
- Checks that both ends of the supported square-footage range are accepted.
- Checks that out-of-range, nonnumeric, and fractional values and unknown markets are rejected.

From the repository root, run `node --test tests/estimate.test.mjs` with Node.js 20 or newer.

For the original API, [`make_prediction.sh`](../make_prediction.sh) is an example request, not an automated test suite. It needs the old backend running separately.

[Project overview](../README.md)
