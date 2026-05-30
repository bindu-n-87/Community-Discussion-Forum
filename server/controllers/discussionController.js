const Discussion = require("../models/Discussion");

// CREATE DISCUSSION
const createDiscussion = async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    const discussion = await Discussion.create({
      title,
      description,
      tags,
      createdBy: req.user.id,
    });

    res.status(201).json(discussion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL DISCUSSIONS
const getDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find()
      .populate("createdBy", "username email")
      .sort({ createdAt: -1 });

    res.json(discussions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE DISCUSSION
const getDiscussionById = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id)
      .populate("createdBy", "username email");

    if (!discussion) {
      return res.status(404).json({ message: "Discussion not found" });
    }

    res.json(discussion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE DISCUSSION
const deleteDiscussion = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({ message: "Not found" });
    }

    if (discussion.createdBy.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await discussion.deleteOne();

    res.json({ message: "Discussion deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createDiscussion,
  getDiscussions,
  getDiscussionById,
  deleteDiscussion,
};