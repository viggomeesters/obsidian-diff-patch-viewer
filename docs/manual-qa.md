# Manual QA

Use the Windows-local `obsidian-test-vault`; do not use the main Life OS vault.

```bash
npm ci
./scripts/check.sh
npm run sync:test-vault -- path/to/obsidian-test-vault/.obsidian/plugins/diff-patch-viewer
npm run smoke:cdp
```

Expected:

- plugin loads from `.obsidian/plugins/diff-patch-viewer`;
- supported files open in the plugin view;
- no runtime network, clipboard, git, or patch-apply behavior is introduced;
- release assets are exactly `main.js`, `manifest.json`, and `styles.css`.
