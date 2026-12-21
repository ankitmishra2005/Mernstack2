const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const pagesDir = path.join(__dirname, "pages");
const routes = {
  "/": "home.html",
  "/home": "home.html",
  "/about": "about.html",
  "/contact": "contact.html"
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (url.pathname === "/style.css") {
      const css = await fs.promises.readFile(path.join(__dirname, "public", "style.css"));
      res.writeHead(200, { "Content-Type": "text/css; charset=utf-8" });
      return res.end(css);
    }

    const file = routes[url.pathname];
    if (!file) {
      const html = await fs.promises.readFile(path.join(pagesDir, "404.html"), "utf8");
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(html);
    }

    const html = await fs.promises.readFile(path.join(pagesDir, file), "utf8");
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  } catch (err) {
    console.error(err);
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("500 - Internal Server Error");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("Routes: /home, /about, /contact");
});
