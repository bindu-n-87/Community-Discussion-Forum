import { useEffect, useState } from "react";
import { getDiscussions } from "../services/api";
import { useNavigate } from "react-router-dom";

import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";

export default function Dashboard() {
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const fetchDiscussions = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getDiscussions();
      setDiscussions(res.data);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Failed to load discussions"
      );
    } finally {
      setLoading(false);
    }
  };

  // LOADING STATE
  if (loading) {
    return <Loading />;
  }

  return (
    <div style={{ padding: "20px" }}>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Community Discussions</h1>

        <button
          onClick={() => navigate("/create-discussion")}
        >
          + Create Discussion
        </button>
      </div>

      {/* ERROR STATE */}
      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}

      {/* EMPTY STATE */}
      {discussions.length === 0 ? (
        <EmptyState message="No discussions yet. Start the first conversation!" />
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          {discussions.map((discussion) => (
            <div
              key={discussion._id}
              onClick={() =>
                navigate(`/discussion/${discussion._id}`)
              }
              style={{
                background: "#ffffff",
                padding: "15px",
                borderRadius: "12px",
                boxShadow:
                  "0 4px 10px rgba(0,0,0,0.08)",
                cursor: "pointer",
                transition: "0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform =
                  "scale(1.02)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform =
                  "scale(1)")
              }
            >
              {/* TITLE */}
              <h3 style={{ marginBottom: "8px" }}>
                {discussion.title}
              </h3>

              {/* DESCRIPTION */}
              <p
                style={{
                  color: "#555",
                  fontSize: "14px",
                  marginBottom: "10px",
                }}
              >
                {discussion.description?.slice(0, 100)}
                ...
              </p>

              {/* META INFO */}
              <div
                style={{
                  fontSize: "12px",
                  color: "#888",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>
                  By:{" "}
                  {discussion.createdBy?.username ||
                    "User"}
                </span>

                <span>
                  {new Date(
                    discussion.createdAt
                  ).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}