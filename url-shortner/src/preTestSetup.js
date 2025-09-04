// src/preTestSetup.js
import logger from "./logger";
import { loadLinks } from "./storage";

export function preTestSetup() {
  logger.info("PreTest: Logger initialized");
  try {
    const db = loadLinks();
    logger.info("PreTest: LocalStorage OK", { linksCount: Object.keys(db).length });
  } catch (err) {
    logger.error("PreTest: storage check failed", { err: err.message });
  }
}
