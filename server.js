import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.env.PORT || 8000);
const mimeTypes = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon"
};

const profiles = [
  { id: "Quiet", label: "Quiet", type: "high-pass", cutoffHz: 250, gain: 1.0 },
  { id: "Speech/Crowd", label: "Speech/Crowd", type: "band-stop", lowHz: 200, highHz: 5000, gain: 0.15 },
  { id: "Noise", label: "Noise", type: "high-pass", cutoffHz: 2500, gain: 0.05 }
];

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, `http://${request.headers.host}`).pathname;
  if (pathname === "/api/health") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ service: "SONIC API", status: "ok", audioProcessing: "browser-local" }));
    return;
  }
  if (pathname === "/api/profiles") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    response.end(JSON.stringify({ sampleRate: 16000, profiles }));
    return;
  }

  let filePath = normalize(join(root, decodeURIComponent(pathname)));
  if (!filePath.startsWith(root)) {
    response.writeHead(403); response.end("Forbidden"); return;
  }
  if (pathname.endsWith("/")) filePath = join(filePath, "index.html");
  try {
    if (!(await stat(filePath)).isFile()) throw new Error("Not a file");
    response.writeHead(200, { "Content-Type": mimeTypes[extname(filePath)] || "application/octet-stream" });
    response.end(await readFile(filePath));
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
});

server.listen(port, () => console.log(`SONIC server running at http://localhost:${port}`));
