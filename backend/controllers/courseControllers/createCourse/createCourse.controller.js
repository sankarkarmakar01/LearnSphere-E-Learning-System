const Course = require("../../../models/courseModel/Course.model");

exports.createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      duration,
      category,
      createdBy,
      level,
      rating,
      lessons,
    } = req.body;

    // Access uploaded files from req.files
    const image =
      req.files && req.files.profileImage
        ? req.files.profileImage[0].filename
        : null;
    const video =
      req.files && req.files.courseVideo
        ? req.files.courseVideo[0].filename
        : null;

    // Convert string numbers to actual numbers
    const numericPrice = Number(price);
    const numericDuration = Number(duration);

    // Validate numeric fields
    if (isNaN(numericPrice)) {
      return res.status(400).json({ message: "Price must be a number" });
    }
    if (isNaN(numericDuration)) {
      return res.status(400).json({ message: "Duration must be a number" });
    }

    const course = new Course({
      title,
      description,
      image,
      price: numericPrice,
      duration: numericDuration,
      category,
      createdBy,
      level,
      rating,
      lessons,
      video,
    });

    await course.save();
    res.status(201).json(course);
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};
