const express = require("express");
const router = express.Router();

const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");

const { auth } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// admin only create/update/delete
router.post("/", auth, authorize("admin"), createTransaction);
router.put("/:id", auth, authorize("admin"), updateTransaction);
router.delete("/:id", auth, authorize("admin"), deleteTransaction);

// analyst + admin can view
router.get("/", auth, authorize("analyst", "admin"), getTransactions);

module.exports = router;