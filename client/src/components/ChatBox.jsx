import { useEffect, useState } from "react";
import { socket } from "../sockets/socket";

export default function ChatBox({ discussionId }) {
  const [msg, setMsg] = useState("");
  const [msgs, setMsgs] = useState([]);

  useEffect(() => {
    socket.emit("join_room", discussionId);

    socket.on("receive_message", (data) => {
      setMsgs((prev) => [...prev, data]);
    });

    return () => socket.off("receive_message");
  }, [discussionId]);

  const send = () => {
    if (!msg) return;

    const data = {
      roomId: discussionId,
      message: msg,
      sender: "You",
    };

    socket.emit("send_message", data);
    setMsgs((prev) => [...prev, data]);
    setMsg("");
  };

  return (
    <div style={{
      marginTop: "20px",
      background: "#fff",
      padding: "15px",
      borderRadius: "10px"
    }}>
      <div style={{ height: "250px", overflowY: "auto" }}>
        {msgs.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.sender === "You" ? "right" : "left",
              margin: "5px 0"
            }}
          >
            <span style={{
              display: "inline-block",
              padding: "8px",
              borderRadius: "8px",
              background: m.sender === "You" ? "#2563eb" : "#e5e7eb",
              color: m.sender === "You" ? "#fff" : "#000"
            }}>
              {m.message}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", marginTop: "10px" }}>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Type message..."
        />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}