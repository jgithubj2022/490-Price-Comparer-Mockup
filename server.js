const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 8000;
const root = __dirname;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

const server = http.createServer((request, response) => {
  const safeUrl = request.url === "/" ? "/index.html" : request.url;
  const filePath = path.join(root, path.normalize(safeUrl).replace(/^(\.\.[/\\])+/, ""));

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
    });
    response.end(content);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Retail Price Compare is live at http://127.0.0.1:${port}`);
});
