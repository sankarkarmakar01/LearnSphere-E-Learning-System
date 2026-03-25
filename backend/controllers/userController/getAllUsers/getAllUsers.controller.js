const User = require("../../../models/userModel/User.model");

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    if (!users) {
      return res.status(500).json({ message: "No Users Found" });
    }
    return res.status(200).json(users);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).json({ message: "Server Error" });
  }
};
