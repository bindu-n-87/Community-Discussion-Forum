import { useState } from "react";
import { createDiscussion } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreateDiscussion() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    tags: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createDiscussion({
        title: form.title,
        description: form.description,
        tags: form.tags.split(",").map((t) => t.trim()),
      });

      navigate("/dashboard");
    } catch (err) {
      alert("Failed to create discussion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          Create New Discussion
        </h2>

        <form onSubmit={handleSubmit}>
          {/* TITLE */}
          <div style={{ marginBottom: "15px" }}>
            <label>Title</label>
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              placeholder="Enter discussion title"
            />
          </div>

          {/* DESCRIPTION */}
          <div style={{ marginBottom: "15px" }}>
            <label>Description</label>
            <textarea
              rows="5"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
              placeholder="Write your discussion..."
            />
          </div>

          {/* TAGS */}
          <div style={{ marginBottom: "15px" }}>
            <label>Tags</label>
            <input
              value={form.tags}
              onChange={(e) =>
                setForm({ ...form, tags: e.target.value })
              }
              placeholder="react,node,mongodb"
            />
            <small style={{ color: "#666" }}>
              Separate tags with commas
            </small>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: loading ? "#999" : "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            {loading ? "Creating..." : "Create Discussion"}
          </button>
        </form>
      </div>
    </div>
  );
}