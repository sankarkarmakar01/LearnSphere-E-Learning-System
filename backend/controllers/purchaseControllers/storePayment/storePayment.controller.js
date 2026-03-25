const dotenv = require("dotenv");
const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const Purchase = require("../../../models/purchaseModel/Purchase.model");

dotenv.config();

exports.storePaymentController = async (req, res) => {
  const { session_id } = req.body;
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    const courseMetadata = JSON.parse(session.metadata.course);

    const purchase = new Purchase({
      courseId: courseMetadata.courseId,
      title: courseMetadata.title,
      price: courseMetadata.price,
      image: courseMetadata.image,
      video: courseMetadata.video,
      createdBy: courseMetadata.createdBy,
    });
    await purchase.save();
    res.json({ success: true, message: "Purchase saved" });
  } catch (error) {
    console.error("Error saving purchase:", error);
    res.status(500).json({ error: "Failed to save purchase" });
  }
};
