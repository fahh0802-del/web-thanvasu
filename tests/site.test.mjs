import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import test, { after, before } from "node:test";

const port = 3117;
const baseUrl = `http://127.0.0.1:${port}`;
let server;

before(async () => {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-H", "127.0.0.1", "-p", String(port)], {
    stdio: "ignore",
  });

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      if ((await fetch(baseUrl)).ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error("Next.js test server did not start");
});

after(() => server?.kill("SIGTERM"));

test("the homepage exposes shared navigation and contact details", async () => {
  const html = await (await fetch(baseUrl)).text();
  assert.match(html, /Our Products/);
  assert.match(html, /href="\/products"/);
  assert.match(html, /href="\/blog"/);
  assert.match(html, /info@thanvasu\.com/);
});

test("all marketing routes render their primary content", async () => {
  for (const [path, title] of [
    ["/", "ระบบบริหารธุรกิจ"],
    ["/products", "ผลิตภัณฑ์ของเรา"],
    ["/blog", "บทความและข่าวสาร"],
  ]) {
    const response = await fetch(`${baseUrl}${path}`);
    assert.equal(response.status, 200, `${path} should return 200`);
    assert.match(await response.text(), new RegExp(title));
  }
});
