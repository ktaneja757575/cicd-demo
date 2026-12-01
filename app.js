const http = require("http");
const { greet } = require("./lib");

const port = process.env.PORT || 8080;

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(greet("v1") + "\n");
  })
  .listen(port, () => console.log("listening on " + port));
