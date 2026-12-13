# CircleCI build configuration

[`config.yml`](config.yml) shows how the capstone set up a repeatable Python build: check out the code, install pinned dependencies in a virtual environment, cache the environment by the requirements checksum, then call the check commands.

The [Makefile](../Makefile) defines a `lint` target for Hadolint and Pylint. The historical CI config also calls `make test`, but the checked-in Makefile does not define that target. This configuration documents the original pipeline setup, not a current passing backend build.

The hosted demo is published by GitHub Pages. Its [JavaScript tests](../tests/README.md) run separately from the legacy CircleCI config.

[Project overview](../README.md)
