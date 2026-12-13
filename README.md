# Home Price Lab

I built and completed this project as a DevOps capstone. The goal was to take a pretrained housing-price model, serve predictions through a Python API, and deploy the service on AWS using Docker and CircleCI.

The version you can try today is a static refactor on GitHub Pages. It runs in the browser and uses fictional comparable sales in place of the original model.

![Home Price Lab showing a $352,000 estimate for a 1,600 sq ft home in fictional Maple Terrace, with three comparable sales and the calculation below.](assets/home-price-lab.jpg)

[**Try Home Price Lab**](https://kkyler24.github.io/awsmicroservicesproject/)

## What I did in the capstone

- **Served a prediction over HTTP.** I used Python, Flask, pandas, and scikit-learn to expose a pretrained model. The [Flask service](app.py) takes a JSON request at `/predict` and returns a prediction as JSON. The [sample request](make_prediction.sh) shows both the endpoint and the input format.
- **Packaged the service and deployed it on AWS.** The [Dockerfile](Dockerfile) describes the runtime and dependencies. The [local Docker script](run_docker.sh) maps port 8000 on the host to port 80 in the container, so the same API can be called from the host.
- **Set up build checks with CircleCI.** The [CI configuration](.circleci/config.yml) installs and caches Python dependencies and calls the project's check commands. The [Makefile](Makefile) uses Hadolint for the Dockerfile and Pylint for the Python code. The [CI guide](.circleci/README.md) explains what the checked-in configuration covers.
- **Refactored the pricing experience for GitHub Pages.** The current demo runs in the browser. It separates the pricing logic from the interface, shows the fictional sales behind each estimate, and has tests for the calculation and input limits.

## Where to look in the repo

| Start here | What you’ll find |
| --- | --- |
| [`app.py`](app.py), [`requirements.txt`](requirements.txt), and [`model_data/`](model_data/README.md) | Original API, pinned Python dependencies, and model artifacts |
| [`Dockerfile`](Dockerfile), [`run_docker.sh`](run_docker.sh), and [`make_prediction.sh`](make_prediction.sh) | Container setup, local runner, and a sample API call |
| [`.circleci/`](.circleci/README.md) and [`Makefile`](Makefile) | CI setup and lint commands |
| [`docs/`](docs/README.md) | Static site files, the pricing calculation, and local preview instructions |
| [`tests/`](tests/README.md) | Current estimator tests and how to run them |

The repo also keeps the original [Docker Hub](upload_docker.sh) and [Kubernetes](run_kubernetes.sh) script templates for reference. They aren't needed to run the public demo.
