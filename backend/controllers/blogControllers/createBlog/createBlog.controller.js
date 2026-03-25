const Blog = require("../../../models/blogModel/Blog.model");

exports.createBlog = async (req, res) => {
  try {
    const {
      title,
      description,
      author,
      authorProfession,
      image,
      category,
      tags,
    } = req.body;

    const newBlog = new Blog({
      title,
      description,
      author,
      authorProfession,
      image,
      category,
      tags,
    });
    await newBlog.save();
    res.status(201).json({
      status: "success",
      data: {
        blog: newBlog,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Failed to create blog",
      error: error.message,
    });
  }
};
