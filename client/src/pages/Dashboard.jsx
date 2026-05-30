import { useEffect, useState } from "react";
import { getDiscussions } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [discussions, setDiscussions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadDiscussions();
  }, []);

  const loadDiscussions = async () => {
    const { data } = await getDiscussions();
    setDiscussions(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Community Forum</h1>

      <button
        onClick={() =>
          navigate("/create-discussion")
        }
      >
        Create Discussion
      </button>

      <hr />

      {discussions.map((discussion) => (
        <div
          key={discussion._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginTop: "10px",
            cursor: "pointer",
          }}
          onClick={() =>
            navigate(
              `/discussion/${discussion._id}`
            )
          }
        >
          <h3>{discussion.title}</h3>

          <p>{discussion.description}</p>

          <small>
            By:{" "}
            {discussion.createdBy?.username}
          </small>
        </div>
      ))}
    </div>
  );
}