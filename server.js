const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 5000;

const server = http.createServer((req, res) => {
  let url = req.url;

  console.log("Requested:", url);

  // ---------------- HOME PAGE ----------------
  switch (url) {
    case "/":
      fs.readFile("./pages/index.html", "utf-8", (err, data) => {
        if (err) return res.end("Home file not found");
        res.end(data);
      });
      break;

    // ---------------- CSS FILE ----------------
    case "/style.css":
      fs.readFile("./pages/style.css", (err, data) => {
        if (err) return res.end("CSS not found");
        res.end(data);
      });
      break;

    // ---------------- ABOUT PAGE ----------------
  case "/about":
  fs.readFile("./pages/about.html", "utf-8", (err, data) => {
    if (err) {
      console.log(err);
      res.end("About file not found");
    } else {
      res.end(data);
    }
  });
  break;
    // ---------------- CONTACT PAGE ----------------
  case "/contact":
  fs.readFile("./pages/contact.html", "utf-8", (err, data) => {
    if (err) {
      console.log(err);
      res.end("About file not found");
    } else {
      res.end(data);
    }
  });
  break;
    // ---------------- BOOK PAGE ----------------
  case "/booking":
  fs.readFile("./pages/booking.html", "utf-8", (err, data) => {
    if (err) {
      console.log(err);
      res.end("About file not found");
    } else {
      res.end(data);
    }
  });
  break;
    // ---------------- LOGIN PAGE ----------------
  case "/login":
  fs.readFile("./pages/login.html", "utf-8", (err, data) => {
    if (err) {
      console.log(err);
      res.end("About file not found");
    } else {
      res.end(data);
    }
  });
  break;

    // ---------------- IMAGES ----------------
    default:
      if (url.startsWith("/images/")) {
        const imgPath = path.join(".", url);

        fs.readFile(imgPath, (err, data) => {
          if (err) {
            res.writeHead(404);
            return res.end("Image not found");
          }

          res.end(data);
        });
      } else {
        res.writeHead(404);
        res.end("404 Page Not Found");
      }
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
