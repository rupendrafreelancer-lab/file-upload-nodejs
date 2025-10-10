const path = require("path");
const express = require("express");
const multer = require("multer");
const app = express();
const PORT = 8000;

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    return cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extends: false }));

app.get("/", (req, res) => {
  console.log(req.query);
  const uploadFile = req.query?.file ? req.query?.file : "";
  res.render("home", { uploadFile });
});

app.post("/upload", upload.single("profileImaghe"), (req, res) => {
  res.redirect("/?file=" + req.file.filename);
});

app.listen(PORT, () => {
  console.log(`Server is running http://localhost:${PORT}`);
});
