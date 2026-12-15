# Contributing

Thanks for helping improve Diff and Patch Viewer.

## Local setup

```bash
npm ci
./scripts/check.sh
```

`./scripts/check.sh` is the one local check: manifest and version rules, a clean `npm ci`, build, tests, lint (repository hygiene and the Obsidian rules), bundle and privacy scans, the type check and the community checks. It needs Node with npm and `jq`, and checks the working tree, so commit or stash first. Enable the pre-push hook once per clone:

```bash
git config core.hooksPath .githooks
```

After publishing a release, `./scripts/check.sh --release` (needs `gh`) verifies it: tag without `v`, not a draft, the assets and the manifest version.

For manual testing, copy the built runtime files into `.obsidian/plugins/diff-patch-viewer/` in a test vault, reload the app, and open supported fixture files.

## Pull requests

- Keep the plugin one-purpose.
- Do not add network APIs in runtime plugin code.
- Do not add clipboard access without explicit user action and documentation.
- Do not use the main Life OS vault for plugin development or testing.
- Run `./scripts/check.sh` before opening a PR.

## Release assets

Community releases must include:

- `main.js`
- `manifest.json`
- `styles.css`
