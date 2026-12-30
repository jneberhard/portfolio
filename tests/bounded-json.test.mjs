import { test } from "node:test";
import assert from "node:assert/strict";
import { readBoundedJson } from "../app/lib/bounded-json.ts";

test("reads normal JSON", async () => {
  assert.deepEqual(await readBoundedJson(new Request("https://example.test", {method:"POST",body:'{"hello":"world"}'}), 32), {hello:"world"});
});
test("rejects oversized bodies without a content length", async () => {
  const body = new ReadableStream({start(controller) {controller.enqueue(new Uint8Array(13)); controller.close();}});
  const request = new Request("https://example.test", {method:"POST",body,duplex:"half"});
  await assert.rejects(readBoundedJson(request,12), {status:413});
});
test("limits bytes, not JavaScript characters", async () => {
  const request = new Request("https://example.test",{method:"POST",body:JSON.stringify("\u00e9\u00e9\u00e9")});
  await assert.rejects(readBoundedJson(request,7), {status:413});
});
test("rejects declared oversized lengths and malformed JSON", async () => {
  await assert.rejects(readBoundedJson(new Request("https://example.test",{method:"POST",headers:{"content-length":"100"},body:"{}"}),12), {status:413});
  await assert.rejects(readBoundedJson(new Request("https://example.test",{method:"POST",body:"{"}),12), {status:400});
});
