const mongoose = require("mongoose");

const Message = require("./models/Message");

const messageSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    message: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

socket.on("send_message", async (data) => {
  // Save to DB
  const newMessage = await Message.create({
    roomId: data.roomId,
    sender: data.userId,
    message: data.message,
  });

  // Broadcast to room
  io.to(data.roomId).emit("receive_message", newMessage);
});

module.exports = mongoose.model("Message", messageSchema);