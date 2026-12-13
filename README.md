# 🏡 Home Price Lab

From an AWS DevOps capstone to an interactive housing price application.

Home Price Lab originally started as the culmination of my DevOps studies, bringing together cloud infrastructure, containerization, API development, continuous integration, and automated code quality checks into one project.

The idea was to take a pretrained housing price prediction model and transform it into a functional application that could be packaged, tested, and deployed in a cloud environment. It was an opportunity to bring several technologies together and gain hands-on experience across the software development and deployment lifecycle.

Since completing the original AWS implementation, I've revisited and refactored the project into an interactive, browser-based application hosted on GitHub Pages.

![Home Price Lab showing a $352,000 estimate for a 1,600 sq ft home in fictional Maple Terrace, with three comparable sales and the calculation below.](assets/home-price-lab.jpg)

[**Try Home Price Lab**](https://kkyler24.github.io/awsmicroservicesproject/)

## ⚙️ Behind the Build

The original capstone brought together several core areas of DevOps and software engineering.

### 🐍 Python & API Development

Using Python, Flask, pandas, and scikit-learn, I exposed a pretrained housing price prediction model through a REST API.

The Flask application accepts property information through a JSON request, processes the input, and returns a housing price prediction through the `/predict` endpoint.

### 🐳 Docker & Containerization

I packaged the application and its dependencies into a Docker container, creating a consistent environment for running the service.

The Dockerfile defines the application environment, while the accompanying shell scripts support local container execution and API testing.

### ☁️ AWS & Cloud Deployment

I deployed the original application on AWS, bringing together the application, containerization, and cloud infrastructure components.

### 🔄 Continuous Integration with CircleCI

I used CircleCI to automate dependency installation and code quality checks, helping identify potential issues earlier in the development lifecycle.

The Makefile brings several development tasks together, including:

- Python dependency installation
- Python code analysis with Pylint
- Dockerfile validation with Hadolint
- Automated code quality checks

These tools helped reinforce the importance of repeatable development processes, consistent configurations, and automated validation.

## 💻 Refactoring for GitHub Pages

The latest iteration separates the pricing logic from the user interface, allowing the application to run directly in the browser.

I've also incorporated tests for pricing calculations and input limits, along with an interactive interface that generates estimated property values using fictional comparable sales.

## 🛠️ Technologies & Tools

| Area | Technologies |
| --- | --- |
| Application Development | Python, Flask |
| Machine Learning & Data | pandas, scikit-learn |
| Cloud Infrastructure | AWS |
| Containerization | Docker |
| Continuous Integration | CircleCI |
| Code Quality | Pylint, Hadolint |
| Development Automation | Makefile, Shell Scripting |
| Version Control & Hosting | Git, GitHub, GitHub Pages |

---

**Engineering with Purpose**

Always learning. Always building. Always improving.
