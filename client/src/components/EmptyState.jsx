export default function EmptyState({ message }) {
  return (
    <div style={{
      textAlign: "center",
      padding: "30px",
      color: "#777"
    }}>
      <h3>{message}</h3>
    </div>
  );
}