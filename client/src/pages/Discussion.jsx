import { useParams } from "react-router-dom";
import ChatBox from "../components/ChatBox";

export default function Discussion() {
  const { id } = useParams();

  return (
    <div>
      <h2>Discussion Room</h2>
      <ChatBox discussionId={id} />
    </div>
  );
}