import { useEffect, useState } from "react";
import { getDiscussions } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getDiscussions();
    setData(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Latest Discussions</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        {data.map((d) => (
          <div
            key={d._id}
            onClick={() => navigate(`/discussion/${d._id}`)}
            style={{
              padding: "15px",
              background: "white",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              cursor: "pointer",
            }}
          >
            <h3>{d.title}</h3>
            <p style={{ color: "#555" }}>
              {d.description?.slice(0, 80)}...
            </p>

            <small>
              By: {d.createdBy?.username}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}