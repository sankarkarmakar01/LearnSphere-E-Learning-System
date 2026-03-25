const User = require("../../../models/userModel/User.model");

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(500).json({ message: "User Not Found" });
    }
    return res.json(user);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).json({ message: "Server Error" });
  }
};
