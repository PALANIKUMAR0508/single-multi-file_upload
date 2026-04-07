const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

//set file size
let file_Size = 1 * 1024 * 1024; //=>1*1024=>1kb 1kb*1024=>1mb

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    //cb=>call back
    cb(null, "./uploads"); //folder name
  },
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname);
    //const newname = `${Date.now()}${extension}`;
    //const newname = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;
    const newname = `${uuidv4()}${extension}`;
    cb(null, newname);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|pdf/;
  const isAllowed = allowedTypes.test(file.mimetype);
  if (isAllowed) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG,JPG,PNG OR PDF files are allowed"), false);
  }
};

exports.upload = multer({
  storage: storage,
  limits: {
    fileSize: file_Size,
  },
  fileFilter: fileFilter,
});

//UUID=>UNIQUE FILENAME >>>Package
//File Size & Filter Vaildation in multer
