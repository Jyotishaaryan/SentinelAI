const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const { handleAnalyze } = require("./routes/analyze");
const { sendJson } = require("./utils/http");

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const CLIENT_DIR = path.join(__dirname, "..", "client");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function resolveClientPath(urlPathname) {
  const normalized = path.posix.normalize(urlPathname || "/");
  const relativePath =
    normalized === "/" ? "index.html" : normalized.replace(/^\/+/, "");
  return path.resolve(CLIENT_DIR, relativePath);
}

function serveStatic(req, res, urlPathname) {
  const filePath = resolveClientPath(urlPathname);
  const allowedPrefix = `${path.resolve(CLIENT_DIR)}${path.sep}`;
  if (filePath !== path.resolve(CLIENT_DIR) && !filePath.startsWith(allowedPrefix)) {
    sendJson(res, 403, { error: "Forbidden path." });
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      if (error.code === "ENOENT") {
        sendJson(res, 404, { error: "Not Found" });
      } else {
        sendJson(res, 500, { error: "Unable to serve file." });
      }
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const baseUrl = `http://${req.headers.host || "localhost"}`;
  const url = new URL(req.url || "/", baseUrl);

  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, {
      status: "ok",
      service: "confusion-to-clarity-engine",
      timestamp: new Date().toISOString()
    });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/analyze") {
    await handleAnalyze(req, res);
    return;
  }

  if (req.method === "GET") {
    serveStatic(req, res, url.pathname);
    return;
  }

  sendJson(res, 405, { error: "Method Not Allowed" });
});

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Confusion to Clarity Engine running on http://localhost:${PORT}`);
});
