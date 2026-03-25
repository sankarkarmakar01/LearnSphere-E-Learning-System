const Purchase = require("../../../models/purchaseModel/Purchase.model");

exports.purchasedCoursesController = async (req, res) => {
  try {
    const courses = await Purchase.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
