import { useEffect, useState } from "react";
import { socket } from "../sockets/socket";

export default function ChatBox({ discussionId }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("join_room", discussionId);

    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, [discussionId]);

  const sendMessage = () => {
    if (!message) return;

    const data = {
      roomId: discussionId,
      message,
    };

    socket.emit("send_message", data);
    setMessage("");
  };

  return (
    <div style={{ padding: "10px" }}>
      <div style={{ height: "300px", overflowY: "auto" }}>
        {messages.map((msg, i) => (
          <div key={i}>{msg.message}</div>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}