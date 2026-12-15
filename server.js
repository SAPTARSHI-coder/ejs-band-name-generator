import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const ADJECTIVES = [
  "Amber", "Copper", "Velvet", "Solar", "Quiet", "Electric",
  "Monsoon", "Rustic", "Cinder", "Golden", "Hollow", "Analog",
];

export const NOUNS = [
  "Compass", "Signal", "Harbor", "Archive", "Orbit", "Loom",
  "Lantern", "Echo", "Bridge", "Circuit", "Cadence", "Atlas",
];

export function createApp({ rng = Math.random } = {}) {
  const app = express();
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "views"));
  app.use(express.static(path.join(__dirname, "public")));
  app.use(express.urlencoded({ extended: true, limit: "16kb" }));

  const history = [];

  app.get("/", (_req, res) => {
    res.render("index", { generatedName: null, history, year: new Date().getFullYear() });
  });

  app.post("/submit", (_req, res) => {
    const adj = ADJECTIVES[Math.floor(rng() * ADJECTIVES.length)];
    const noun = NOUNS[Math.floor(rng() * NOUNS.length)];
    const generatedName = `${adj} ${noun}`;
    history.unshift(generatedName);
    if (history.length > 8) history.pop();
    res.render("index", { generatedName, history, year: new Date().getFullYear() });
  });

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 3002);
  const host = process.env.HOST || "127.0.0.1";
  createApp().listen(port, host, () => {
    console.log(`EJS Band Name Generator at http://${host}:${port}`);
  });
}
