import fs from "node:fs/promises";
import path from "node:path";

const PLUGIN_ID = "diff-patch-viewer";
const TEST_VAULT_NAME = "obsidian-test-vault";
const PLUGIN_FOLDER = `${TEST_VAULT_NAME}/.obsidian/plugins/${PLUGIN_ID}`;
const ARTIFACTS = ["main.js", "manifest.json", "styles.css"];

const rawTarget = process.argv[2];
if (!rawTarget) {
  console.error(
    `No target given. Pass the plugin folder of your test vault:\n  npm run sync:test-vault -- /path/to/${PLUGIN_FOLDER}`,
  );
  process.exit(1);
}

const target = path.resolve(rawTarget);
const normalized = target.replaceAll("\\", "/").toLowerCase();

if (!normalized.endsWith(`/${PLUGIN_FOLDER}`)) {
  throw new Error(`Refusing unsafe target. Expected a path ending in ${PLUGIN_FOLDER}, got: ${target}`);
}
const vaultRoot = path.resolve(target, "../../..");
if (path.basename(vaultRoot).toLowerCase() !== TEST_VAULT_NAME) {
  throw new Error(`Refusing unsafe target. Expected a path ending in ${PLUGIN_FOLDER}, got: ${target}`);
}
if (!(await fs.stat(vaultRoot).catch(() => null))?.isDirectory()) {
  throw new Error(`Test vault not found: ${vaultRoot}`);
}
await assertNotInsideAnotherVault(vaultRoot, target);

await fs.mkdir(target, { recursive: true });
const copied = [];
for (const artifact of ARTIFACTS) {
  const source = path.resolve(artifact);
  const destination = path.join(target, artifact);
  const stat = await fs.stat(source);
  await fs.copyFile(source, destination);
  copied.push({ artifact, source, destination, bytes: stat.size });
}

console.log(JSON.stringify({ ok: true, target, copied }, null, 2));

async function assertNotInsideAnotherVault(vaultRoot, targetPath) {
  let dir = path.dirname(vaultRoot);
  for (;;) {
    const config = await fs.stat(path.join(dir, ".obsidian")).catch(() => null);
    if (config?.isDirectory()) {
      throw new Error(`Refusing a target inside another vault (${dir}): ${targetPath}`);
    }
    const parent = path.dirname(dir);
    if (parent === dir) return;
    dir = parent;
  }
}
