import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('development and preview server bind to loopback by default',()=>{
 const source=readFileSync(new URL('../scripts/serve.mjs',import.meta.url),'utf8');
 assert.match(source,/\.listen\(port, "127\.0\.0\.1",/);
});
