import { useEffect, useState } from "react";
import { preTestSetup } from "./preTestSetup";
import logger from "./logger";
import { getLink, setLink, allLinksArray, deleteLink } from "./storage";
import LogsModal from "./components/LogsModal";
import { QRCodeCanvas } from "qrcode.react";   // ✅ FIXED IMPORT

function generateCode(len = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export default function App() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [minutes, setMinutes] = useState("");
  const [links, setLinks] = useState([]);
  const [logsOpen, setLogsOpen] = useState(false);

  useEffect(() => {
    preTestSetup();
    setLinks(allLinksArray());
    const params = new URLSearchParams(window.location.search);
    const code = params.get("c");
    if (code) handleRedirect(code);
  }, []);

  function handleRedirect(code) {
    logger.info("Redirect attempt", { code });
    const entry = getLink(code);
    if (!entry) {
      alert("Link not found");
      logger.warn("Redirect failed - not found", { code });
      return;
    }
    if (Date.now() > entry.validUntil) {
      alert("Link expired");
      logger.warn("Redirect failed - expired", { code });
      return;
    }
    entry.clicks = (entry.clicks || 0) + 1;
    setLink(code, entry);
    logger.info("Redirect success", { code, url: entry.url });
    window.location.replace(entry.url);
  }

  function handleCreate(e) {
    e.preventDefault();
    if (!isValidUrl(url)) {
      alert("Invalid URL");
      return;
    }
    const code = alias || generateCode();
    if (getLink(code)) {
      alert("Alias already exists");
      logger.warn("Alias taken", { code });
      return;
    }
    const mins = minutes ? parseInt(minutes) : 30;
    const validUntil = Date.now() + mins * 60 * 1000;
    const record = { code, url, createdAt: Date.now(), validUntil, clicks: 0 };
    setLink(code, record);
    logger.info("Short link created", { code, url });
    setLinks(allLinksArray());
    setUrl("");
    setAlias("");
    setMinutes("");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>React URL Shortener</h1>
      <form onSubmit={handleCreate}>
        <input
          placeholder="Enter URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <input
          placeholder="Custom alias (optional)"
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
        />
        <input
          placeholder="Validity minutes (default 30)"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
        />
        <button type="submit">Shorten</button>
      </form>
      <h2>Your Links</h2>
      <ul>
        {links.map((l) => (
          <li key={l.code}>
            <b>{window.location.origin + "/?c=" + l.code}</b> → {l.url}  
            (Clicks: {l.clicks}, Expires: {new Date(l.validUntil).toLocaleString()})
            <button
              onClick={() =>
                navigator.clipboard.writeText(window.location.origin + "/?c=" + l.code)
              }
            >
              Copy
            </button>
            <QRCodeCanvas value={window.location.origin + "/?c=" + l.code} size={64} />
            <button
              onClick={() => {
                deleteLink(l.code);
                setLinks(allLinksArray());
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => setLogsOpen(true)}>View Logs</button>
      <LogsModal open={logsOpen} onClose={() => setLogsOpen(false)} />
    </div>
  );
}
