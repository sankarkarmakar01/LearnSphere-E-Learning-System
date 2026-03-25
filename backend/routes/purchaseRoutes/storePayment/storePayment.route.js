const express = require("express");
const {
  storePaymentController,
} = require("../../../controllers/purchaseControllers/storePayment/storePayment.controller");
const router = express.Router();

router.post("/store-payment", storePaymentController);

module.exports = router;
