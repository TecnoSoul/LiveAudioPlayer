# Contributing

## Setup

Node 22 or 24. See [Development](README.md#development) in the README.

## Workflow

1. Branch from `main` and open a pull request. Do not push to `main` directly.
2. Before opening it, run `npm test`, `npm run lint` and `npm run build`.
3. If you touched `packages/`, run `npm run build:wp` and commit the generated JS.
4. Add a line under `Unreleased` in [CHANGELOG.md](CHANGELOG.md). Version numbers change only at release time.

Ideas that are agreed but not started are in [ROADMAP.md](ROADMAP.md).

## Licensing of contributions

A contribution is licensed like the folder it changes: MIT for `packages/` and `wordpress/tecnosoul-radio-player/`, GPL-3.0 with the [application store exception](LICENSE-EXCEPTION.md) for the rest. By contributing to the app you agree to both.
