const express = require("express");
const {
  createCheckoutSessionController,
} = require("../../../controllers/purchaseControllers/createCheckoutSession/createCheckoutSession.controller");
const router = express.Router();

router.post("/create-checkout-session", createCheckoutSessionController);

module.exports = router;
