
const LOGS_KEY = "urlshort.logs.v1";
const MAX_ENTRIES = 2000;

function _read() {
  try { return JSON.parse(localStorage.getItem(LOGS_KEY) || "[]"); }
  catch { return []; }
}
function _write(arr) {
  localStorage.setItem(LOGS_KEY, JSON.stringify(arr.slice(-MAX_ENTRIES)));
}

function append(level, message, meta) {
  const entry = {
    ts: new Date().toISOString(),
    level,
    message: typeof message === "string" ? message : JSON.stringify(message),
    meta: meta ?? null
  };
  const logs = _read();
  logs.push(entry);
  _write(logs);
}

export default {
  info: (m, meta) => append("info", m, meta),
  warn: (m, meta) => append("warn", m, meta),
  error: (m, meta) => append("error", m, meta),
  debug: (m, meta) => append("debug", m, meta),
  getAll: () => _read(),
  clear: () => localStorage.removeItem(LOGS_KEY)
};
