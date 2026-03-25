const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../../models/userModel/User.model");

exports.signupController = async (req, res) => {
  const { username, email, password, role } = req.body;
  try {
    //? Check if user exists
    let user = await User.findOne({ $or: [{ email }, { username }] });
    if (user) {
      return res
        .status(400)
        .json({ message: "Username or email already exists" });
    }

    //^ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //? Create user
    user = new User({
      username,
      email,
      password: hashedPassword,
      role: role || "user",
    });
    await user.save();

    //? Generate JWT
    const payload = { userId: user._id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "12h",
    });

    res.status(201).json({ token });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
