const express = require("express");
const authMiddleware = require("../../middlewares/authMiddleware/auth.middleware");
const {
  dashboardController,
} = require("../../controllers/protectedRouteControllers/dashboardController/dashboard.controller");
const router = express.Router();

router.get("/dashboard", authMiddleware, dashboardController);

module.exports = router;
