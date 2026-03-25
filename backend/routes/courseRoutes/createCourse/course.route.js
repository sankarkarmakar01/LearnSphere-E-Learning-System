const express = require("express");
const {
  createCourse,
} = require("../../../controllers/courseControllers/createCourse/createCourse.controller");
const router = express.Router();
const multer = require("multer");

const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./uploads");
    },
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  }),
  limits: {
    fileSize: 50 * 1024 * 1024, //* 50MB limit
  },
  fileFilter: (req, file, cb) => {
    if (
      file.fieldname === "profileImage" &&
      !file.mimetype.startsWith("image/")
    ) {
      return cb(new Error("Profile image must be an image file"));
    }
    if (
      file.fieldname === "courseVideo" &&
      !file.mimetype.startsWith("video/")
    ) {
      return cb(new Error("Course video must be a video file"));
    }
    cb(null, true);
  },
});

router.post(
  "/create-course",
  (req, res, next) => {
    upload.fields([{ name: "profileImage" }, { name: "courseVideo" }])(
      req,
      res,
      (err) => {
        if (err instanceof multer.MulterError) {
          return res
            .status(400)
            .json({ message: "File upload error", error: err.message });
        } else if (err) {
          return res
            .status(400)
            .json({ message: "File upload error", error: err.message });
        }
        next();
      }
    );
  },
  createCourse
);

module.exports = router;
