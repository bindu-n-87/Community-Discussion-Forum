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

    socket.emit("send_message", {
      roomId: discussionId,
      message: msg,
    });

    setMsg("");
  };

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "15px",
        background: "white",
        borderRadius: "10px",
      }}
    >
      <div
        style={{
          height: "250px",
          overflowY: "auto",
          border: "1px solid #eee",
          padding: "10px",
        }}
      >
        {msgs.map((m, i) => (
          <div key={i} style={{ marginBottom: "8px" }}>
            💬 {m.message}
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