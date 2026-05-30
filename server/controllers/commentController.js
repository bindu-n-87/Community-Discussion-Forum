const Comment = require("../models/Comment");

// ADD COMMENT
const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const discussionId = req.params.id;

    const comment = await Comment.create({
      text,
      discussionId,
      userId: req.user.id,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET COMMENTS FOR DISCUSSION
const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ discussionId: req.params.id })
      .populate("userId", "username email")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addComment, getComments };