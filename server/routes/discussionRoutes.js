const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createDiscussion,
  getDiscussions,
  getDiscussionById,
  deleteDiscussion,
} = require("../controllers/discussionController");

// PUBLIC
router.get("/", getDiscussions);
router.get("/:id", getDiscussionById);

// PROTECTED
router.post("/", protect, createDiscussion);
router.delete("/:id", protect, deleteDiscussion);

module.exports = router;