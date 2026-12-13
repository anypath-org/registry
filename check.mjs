import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { verify } from "./sdk/sdk.ts";
for (const root of ["", "v2/"]) {
  const raw = readFileSync(root + "registry.json");
  const list = JSON.parse(raw);
  assert(
    Array.isArray(list) &&
      list.length > 0 &&
      list.length <= 50 &&
      raw.length <= 1048576,
  );
  const files = new Set(readdirSync(root + "packages"));
  for (const entry of list) {
    const { manifest, fingerprint } = await verify(entry);
    assert.equal(manifest.apiVersion, root ? 2 : 1);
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
