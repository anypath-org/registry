import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { verify } from "./sdk/sdk.ts";
const raw = readFileSync("registry.json");
const list = JSON.parse(raw);
assert(Array.isArray(list) && list.length > 0 && list.length <= 50 && raw.length <= 1048576);
const files = new Set(readdirSync("packages"));
for (const entry of list) {
  const { manifest, fingerprint } = await verify(entry);
  const file = manifest.id + ".json";
  assert(files.delete(file));
  assert.deepEqual(JSON.parse(readFileSync("packages/" + file)), entry);
  console.log(manifest.id, fingerprint);
}
assert.equal(files.size, 0);
