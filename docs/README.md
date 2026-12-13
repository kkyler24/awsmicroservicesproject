# Static demo

This folder is what GitHub Pages serves. The page runs entirely in the browser and uses fictional sales. It does not load the original model or call the Flask API.

| File | What it does |
| --- | --- |
| [`index.html`](index.html) | Defines the form, result area, and comparable-sales table. |
| [`style.css`](style.css) | Styles the page and stacks the panels on narrower screens. |
| [`app.mjs`](app.mjs) | Reads the form, calls the estimator, and renders the result and sales table. |
| [`estimate.mjs`](estimate.mjs) | Holds the fictional sales, validates the inputs, and multiplies the median price per square foot by the entered area. The calculation doesn't depend on the page. |
| [`.nojekyll`](.nojekyll) | Tells GitHub Pages to serve this folder as-is. |

From the repository root, run `python3 -m http.server 8000 --directory docs` and open `http://localhost:8000`.

[Project overview](../README.md) · [Estimator tests](../tests/README.md)
