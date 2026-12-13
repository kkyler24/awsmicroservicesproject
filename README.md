# Home Price Lab

I built this as a DevOps capstone to practice deploying a Python Flask microservice on AWS and working with CircleCI. I completed the AWS deployment, then took it down so I wouldn’t keep paying for cloud resources just to show the project.

When I revisited it for my portfolio, I refactored the pricing experience into a static demo on GitHub Pages. You can try it in your browser without an AWS account or a running backend.

![Home Price Lab showing a $352,000 estimate for a 1,600 sq ft home in fictional Maple Terrace, with three comparable sales and the calculation below.](assets/home-price-lab.jpg)

[**Try Home Price Lab**](https://kkyler24.github.io/awsmicroservicesproject/)

## What I built

Pick a fictional market and enter a home’s square footage. The app finds the median price per square foot from three sample sales, multiplies it by the home’s size, and shows the calculation alongside the estimate. The example above uses **1,600 sq ft × $220 per sq ft = $352,000**.

## What it shows

- **The original DevOps capstone:** A Python Flask prediction API, Docker for packaging, CircleCI for continuous integration, and AWS for deployment.
- **The browser demo:** HTML, CSS, and JavaScript, with the calculation separate from the interface so it can be tested on its own. GitHub Pages serves the files, and the pricing inputs stay in the browser.

I left the original Flask code in the repo to show where the project started. The live demo uses fictional sales instead of the original model. [Scikit-learn documented ethical concerns with the Boston Housing dataset](https://scikit-learn.org/1.0/modules/generated/sklearn.datasets.load_boston.html), and fictional sales let me show exactly where each number comes from. The demo is for learning, not an appraisal.

## Run it locally

From the repo root, run `python3 -m http.server 8000 --directory docs` and open `http://localhost:8000`.

To test the calculation and input limits, run `node --test tests/estimate.test.mjs` (Node.js 20+).
