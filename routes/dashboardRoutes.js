const express = require("express");
const router = express.Router();

const { getSummary } = require("../controllers/dashboardController");
const { auth } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// analyst + admin
router.get("/summary", auth, authorize("analyst", "admin"), getSummary);

module.exports = router;