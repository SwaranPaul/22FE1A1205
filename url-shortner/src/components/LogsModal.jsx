// src/components/LogsModal.jsx
import logger from "../logger";

export default function LogsModal({ open, onClose }) {
  if (!open) return null;
  const logs = logger.getAll();
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{ background: "white", padding: "20px", width: "80%", maxHeight: "80%", overflowY: "auto" }}>
        <h2>Logs</h2>
        <button onClick={onClose}>Close</button>
        <table border="1" cellPadding="5" style={{ marginTop: "10px", width: "100%" }}>
          <thead><tr><th>Time</th><th>Level</th><th>Message</th></tr></thead>
          <tbody>
            {logs.map((l, i) => (
              <tr key={i}>
                <td>{l.ts}</td>
                <td>{l.level}</td>
                <td>{l.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
