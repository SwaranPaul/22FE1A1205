// src/storage.js
const LINKS_KEY = "urlshort.links.v1";

export function loadLinks() {
  try { return JSON.parse(localStorage.getItem(LINKS_KEY) || "{}"); }
  catch { return {}; }
}
export function saveLinks(obj) {
  localStorage.setItem(LINKS_KEY, JSON.stringify(obj));
}
export function getLink(code) {
  return loadLinks()[code] ?? null;
}
export function setLink(code, record) {
  const db = loadLinks(); db[code] = record; saveLinks(db);
}
export function deleteLink(code) {
  const db = loadLinks(); delete db[code]; saveLinks(db);
}
export function allLinksArray() {
  return Object.entries(loadLinks()).map(([code, r]) => ({ code, ...r }));
}
