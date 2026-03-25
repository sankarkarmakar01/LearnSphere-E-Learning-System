const User = require("../../../models/userModel/User.model");

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!user) {
      return res.status(404).json({ error: " User not found" });
    }
    res.json(user);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).json({ message: "Server Error" });
  }
};
