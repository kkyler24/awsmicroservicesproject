# Home Price Lab

I built and completed this project as a DevOps capstone. The goal was to take a pretrained housing-price model, serve predictions through a Python API, and deploy the service on AWS using Docker and CircleCI.

The version you can try today is a static refactor on GitHub Pages. It runs in the browser and uses fictional comparable sales in place of the original model.

![Home Price Lab showing a $352,000 estimate for a 1,600 sq ft home in fictional Maple Terrace, with three comparable sales and the calculation below.](assets/home-price-lab.jpg)

[**Try Home Price Lab**](https://kkyler24.github.io/awsmicroservicesproject/)

## What I built and ran

**The prediction API.** I used [Flask and Python](app.py) to serve a pretrained scikit-learn model over HTTP. The API turned a JSON request into a pandas DataFrame, passed it to the model, and returned a price prediction as JSON. [The sample request](make_prediction.sh) shows what a caller sent to the API.

**Docker and AWS.** I packaged the Flask service and its Python dependencies with [Docker](Dockerfile) so the same service could run locally and in the deployment environment. The [local runner](run_docker.sh) built the image and exposed the API on port 8000. I completed the capstone by deploying the containerized service on AWS.

**Make and CircleCI.** I used the [Makefile](Makefile) to group dependency installation and linting into reusable commands. Hadolint checked the Dockerfile and Pylint checked the Python code. The [CircleCI configuration](.circleci/config.yml) installed and cached dependencies and called those checks. It also references a legacy `make test` target that isn't defined in this checkout.

## What runs today

The [static demo](docs/index.html) uses HTML, CSS, and JavaScript on GitHub Pages. It calculates an estimate in the browser using the median price per square foot from three fictional sales and shows the numbers behind it. The [estimator tests](tests/estimate.test.mjs) cover the calculation and input limits.

To try it locally, run `python3 -m http.server 8000 --directory docs` from the repo root and open `http://localhost:8000`. To run the current tests, use `node --test tests/estimate.test.mjs` with Node.js 20 or newer.
