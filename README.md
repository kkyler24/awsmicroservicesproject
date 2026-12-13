# Home Price Lab

I built and completed this project as a DevOps capstone. The goal was to take a pretrained housing-price model, serve predictions through a Python API, and deploy the service on AWS using Docker and CircleCI.

The version you can try today is a static refactor on GitHub Pages. It runs in the browser and uses fictional comparable sales in place of the original model.

![Home Price Lab showing a $352,000 estimate for a 1,600 sq ft home in fictional Maple Terrace, with three comparable sales and the calculation below.](assets/home-price-lab.jpg)

[**Try Home Price Lab**](https://kkyler24.github.io/awsmicroservicesproject/)

## How I built the capstone

- **[Python and Flask](app.py):** Exposed the model through a `/predict` endpoint so another application could request an estimate over HTTP.
- **[Docker](Dockerfile):** Packaged the API and its dependencies together, so the same service could run locally and in the deployment environment.
- **[CircleCI](.circleci/config.yml):** Configured the build to install dependencies and run checks. The [Makefile](Makefile) defines the lint commands for the Python code and Dockerfile.
- **AWS:** Deployed the containerized service. The [sample prediction request](make_prediction.sh) shows how to call the original API locally.

## How the static demo works

The HTML, CSS, and JavaScript demo takes a home’s square footage and uses the median price per square foot from three fictional sales. It shows the numbers behind the estimate. The [estimator tests](tests/estimate.test.mjs) cover the calculation, changes to the inputs, and invalid entries.

Run the demo locally with `python3 -m http.server 8000 --directory docs` and open `http://localhost:8000`. Run the tests with `node --test tests/estimate.test.mjs` (Node.js 20+).
