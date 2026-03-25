const User = require("../../../models/userModel/User.model");

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }
    return res.status(200).json({ message: "User Deleted Successfully" });
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).json({ message: "Server Error" });
  }
};
