# Home Price Lab

I started this project to practice turning a Python housing-price API into a service I could run in Docker. The browser demo brings back the pricing idea without needing an AWS account or a Python server.

## Browser demo

[Open Home Price Lab](https://kkyler24.github.io/awsmicroservicesproject/).

The demo uses HTML, CSS, and JavaScript. Pick a fictional market and enter a home’s square footage. The page shows three sample sales and multiplies their median price per square foot by your input. It does not collect data, call the Flask API, or use the original model. It is not an appraisal.

To try it locally: run `python3 -m http.server 8000 --directory docs` and open `http://localhost:8000`. Run the estimator tests with `node --test tests/estimate.test.mjs` (Node 20+). Only `docs/` is intended for GitHub Pages.

## Why the model changed

The original course exercise used a pretrained model based on the Boston Housing dataset. The [scikit-learn maintainers documented ethical problems with the dataset](https://scikit-learn.org/1.0/modules/generated/sklearn.datasets.load_boston.html). The demo uses synthetic comparable sales and a simple, inspectable calculation instead. It does not claim the original model’s behavior or accuracy.

## Original course project (archive)

The Flask API, Dockerfile, and deployment scripts below are preserved for reference; those instructions are historical and the backend is not part of this demo.

## Ky's Project Overview

In this project, I will apply the skills I've have acquired in this course to operationalize a Machine Learning Microservice API.

You are given a pre-trained, `sklearn` model that has been trained to predict housing prices in Boston according to several features, such as average rooms in a home and data about highway access, teacher-to-pupil ratios, and so on. You can read more about the data, which was initially taken from Kaggle, on [the data source site](https://www.kaggle.com/c/boston-housing). This project tests your ability to operationalize a Python flask app—in a provided file, `app.py`—that serves out predictions (inference) about housing prices through API calls. This project could be extended to any pre-trained machine learning model, such as those for image recognition and data labeling.

### Project Tasks

Your project goal is to operationalize this working, machine learning microservice using [kubernetes](https://kubernetes.io/), which is an open-source system for automating the management of containerized applications. In this project you will:

- Test your project code using linting
- Complete a Dockerfile to containerize this application
- Deploy your containerized application using Docker and make a prediction
- Improve the log statements in the source code for this application
- Configure Kubernetes and create a Kubernetes cluster
- Deploy a container using Kubernetes and make a prediction
- Upload a complete Github repo with CircleCI to indicate that your code has been tested

You can find a detailed [project rubric, here](https://review.udacity.com/#!/rubrics/2576/view).

**The final implementation of the project will showcase your abilities to operationalize production microservices.**

---

## Setup the Environment

- Create a virtualenv and activate it
- Run `make install` to install the necessary dependencies

### Running `app.py`

1. Standalone: `python app.py`
2. Run in Docker: `./run_docker.sh`
3. Run in Kubernetes: `./run_kubernetes.sh`

### Kubernetes Steps

- Setup and Configure Docker locally
- Setup and Configure Kubernetes locally
- Create Flask app in Container
- Run via kubectl
