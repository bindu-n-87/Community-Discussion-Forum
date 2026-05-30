const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addComment,
  getComments,
} = require("../controllers/commentController");

// GET COMMENTS (PUBLIC)
router.get("/:id", getComments);

// ADD COMMENT (PROTECTED)
router.post("/:id", protect, addComment);

module.exports = router;