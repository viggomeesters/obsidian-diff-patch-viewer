# Diff and Patch Viewer

Read-only Obsidian viewer for `.diff` and `.patch` files.

## Scope

This plugin only renders diff and patch files. It does **not** apply patches, call `git`, modify files, or bundle unrelated Git Viewer behavior.

## Features

- opens `.diff` and `.patch` through a custom read-only view;
- shows file list and per-file stats;
- shows hunk headers;
- highlights additions and deletions;
- falls back to raw read-only text when no unified diff hunk is detected.

## Installation

Install [Diff and Patch Viewer from the Obsidian Community plugin directory](https://community.obsidian.md/plugins/diff-patch-viewer).

## Development

```bash
npm ci
./scripts/check.sh
npm run sync:test-vault
npm run smoke:cdp
```

`npm run sync:test-vault` copies only `main.js`, `manifest.json`, and `styles.css` to the plugin folder of a separate test vault:

```text
path/to/obsidian-test-vault/.obsidian/plugins/diff-patch-viewer
```

The default target is `DEFAULT_TARGET` in `scripts/sync-test-vault.mjs`. The sync script refuses `Syncthing/vault` targets.


[Obsidian 1.15.1 assessment: checked source, local results and remaining host validation](docs/obsidian-1.15.1.md).
