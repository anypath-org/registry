import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { verify } from "./sdk/sdk.ts";
for (const root of ["", "v2/"]) {
  const raw = readFileSync(root + "registry.json");
  const list = JSON.parse(raw);
  // The root catalog is empty since the basic plugins were retired.
  assert(
    Array.isArray(list) &&
      (root === "" || list.length > 0) &&
      list.length <= 50 &&
      raw.length <= 1048576,
  );
  const files = new Set(
    existsSync(root + "packages") ? readdirSync(root + "packages") : [],
  );
  for (const entry of list) {
    const { manifest, fingerprint } = await verify(entry);
    assert.equal(manifest.apiVersion, 1);
    const file = manifest.id + ".json";
    assert(files.delete(file));
    assert.deepEqual(
      JSON.parse(readFileSync(root + "packages/" + file)),
      entry,
    );
    console.log(manifest.id, fingerprint);
  }
  assert.equal(files.size, 0);
}

const versions = new Set();
for (const file of readdirSync("history")) {
  const item = JSON.parse(readFileSync("history/" + file));
  const { manifest: m } = await verify(item);
  assert.equal(JSON.parse(Buffer.from(item.payload, "base64")).apiVersion, 1);
  assert.equal(file, m.id + "-" + m.version + ".json");
  assert(!versions.has(file));
  versions.add(file);
}
assert(versions.size >= 1);
