// 零依赖静态服务器 —— 双击 run.bat 或执行 npm start 即可预览
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 5173;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

const server = http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end("Bad Request");
    return;
  }

  if (urlPath === "/") urlPath = "/index.html";
  // 允许 /privacy 这种无扩展名访问
  if (!path.extname(urlPath)) urlPath += ".html";

  const filePath = path.join(ROOT, path.normalize(urlPath).replace(/^(\.\.[/\\])+/, ""));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(
        '<!doctype html><meta charset="utf-8"><title>404</title>' +
        '<body style="background:#070d12;color:#e9eff5;font-family:sans-serif;display:grid;place-items:center;height:100vh;margin:0;text-align:center">' +
        '<div><h1 style="font-size:64px;margin:0;color:#00d17a">404</h1>' +
        '<p style="color:#93a6b8">الصفحة غير موجودة · <a href="/" style="color:#00d17a">الرئيسية</a></p></div></body>'
      );
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log("");
  console.log("  Landing page running:");
  console.log("  ->  http://127.0.0.1:" + PORT);
  console.log("");
  console.log("  Ctrl+C to stop.");
});