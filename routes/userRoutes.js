const express = require("express");
const router = express.Router();
const { register, login, getAllUsers , updateRole} = require("../controllers/userController");
const { auth } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");



router.post("/register", register);
router.post("/login", login);
router.patch("/:id/role", auth, authorize("admin"), updateRole);
router.get("/", auth, authorize("admin"), getAllUsers);

module.exports = router;