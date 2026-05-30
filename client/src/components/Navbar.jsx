import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/";
};

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 20px",
        background: "#1f2937",
        color: "white",
        alignItems: "center",
      }}
    >
      <h2>Community Forum</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/dashboard" style={{ color: "white" }}>
          Dashboard
        </Link>

        <Link to="/create-discussion" style={{ color: "white" }}>
          Create
        </Link>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}