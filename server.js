const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const host = "0.0.0.0";
const port = Number(process.env.PORT || 3003);
const basePath = normalizeBasePath(process.env.BASE_PATH || "/");
const publicDir = path.join(__dirname, "public");

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function normalizeBasePath(raw) {
  if (!raw || raw === "/") return "/";
  const trimmed = raw.replace(/\/+$/, "");
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function insideBasePath(pathname) {
  if (basePath === "/") return pathname;
  if (!pathname.startsWith(basePath)) return null;
  const stripped = pathname.slice(basePath.length);
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
}

function safeFilePath(urlPath) {
  const target = urlPath === "/" ? "/index.html" : decodeURIComponent(urlPath);
  const normalized = path.normalize(target).replace(/^(\.\.[/\\])+/, "");
  return path.join(publicDir, normalized);
}

function sendFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal Server Error");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": contentTypes[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600"
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);
  const localPath = insideBasePath(requestUrl.pathname);

  if (localPath === null) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }

  let filePath = safeFilePath(localPath);
  if (!filePath.startsWith(publicDir)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    if (err && err.code === "ENOENT") {
      sendFile(res, path.join(publicDir, "index.html"));
      return;
    }

    sendFile(res, filePath);
  });
});

server.listen(port, host, () => {
  const entryPath = basePath === "/" ? "/" : `${basePath}/`;
  console.log(`Stock Dash running: http://${host}:${port}${entryPath}`);
});
