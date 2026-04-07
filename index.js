//import { upload } from "./upload";

const express = require("express");
const multer = require("multer");
const { upload } = require("./upload");
const path = require("path");

const app = express();
const folderLocation = path.join(__dirname, "uploads");
app.use("/uploads", express.static(folderLocation)); //user vanthu browser la direct tha open panni pakka mudiyum
//const upload=multer({dest:"uploads/"});

//Check Connections
app.get("/", (req, res) => {
  res.send("Api Working....");
});

//single file upload
app.post("/upload/file", upload.single("image"), (req, res) => {
  return res.json({ message: "File Uploaded", data: req.file });
});

//Multi File Upload
app.post("/upload/files", upload.array("images", 10), (req, res) => {
  return res.json({ message: "Files Uploaded", data: req.files });
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    switch (err.code) {
      case "LIMIT_FILE_SIZE":
        return res
          .status(400)
          .json({ message: "Error:File too large! Maximum size is 1MB." });
      default:
        return res.status(400).json({ message: `Multer Error:${err.message}` });
    }
  }else{
    return res.status(400).json({error:err.message})
  }
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});

/*
const path = require("path");
const filename = "hello.jpeg";
console.log(path.extname(filename));*/
