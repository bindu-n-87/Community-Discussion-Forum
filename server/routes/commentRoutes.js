const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addComment,
  getComments,
} = require("../controllers/commentController");

router.get("/:id", getComments);
router.post("/:id", protect, addComment);

module.exports = router;