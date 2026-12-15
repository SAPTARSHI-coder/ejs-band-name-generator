import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "./server.js";

test("EJS Band Generator renders landing page and generates names on POST /submit", async () => {
  const app = createApp({ rng: () => 0 }); // deterministic: "Amber Compass"
  const server = app.listen(0, "127.0.0.1");
  try {
    await once(server, "listening");
    const { port } = server.address();
    const base = `http://127.0.0.1:${port}`;

    const r1 = await fetch(`${base}/`);
    assert.equal(r1.status, 200);
    assert.match(await r1.text(), /Generate a Band or Project Name/);

    const r2 = await fetch(`${base}/submit`, { method: "POST" });
    assert.equal(r2.status, 200);
    assert.match(await r2.text(), /Amber Compass/);
  } finally {
    server.closeAllConnections?.();
    await new Promise((resolve) => server.close(resolve));
  }
});
