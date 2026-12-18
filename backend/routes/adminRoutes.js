const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    getAllUsers
} = require("../controllers/adminController");

router.get("/users", protect, authorizeRoles("admin"), getAllUsers);

module.exports = router;