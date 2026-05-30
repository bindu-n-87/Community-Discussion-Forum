// src/pages/CreateDiscussion.jsx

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createDiscussion({
      title: form.title,
      description: form.description,
      tags: form.tags.split(","),
    });

    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h2>Create Discussion</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value,
            })
          }
        />

        <input
          placeholder="react,node,mongodb"
          value={form.tags}
          onChange={(e) =>
            setForm({ ...form, tags: e.target.value })
          }
        />

        <button type="submit">
          Create Discussion
        </button>
      </form>
    </div>
  );
}