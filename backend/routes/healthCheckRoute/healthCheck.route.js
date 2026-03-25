const express = require("express");
const router = express();

router.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

module.exports = router;
