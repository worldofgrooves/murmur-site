// Single source of truth for the current release. Bump LATEST_VERSION on
// each new version — the download buttons and every bug-report link derive
// from it — and add the release to changelog/releases.ts.
export const LATEST_VERSION = "1.4.034";

export const DMG_URL = `https://updates.madebyplume.com/murmur/Murmur-${LATEST_VERSION}.dmg`;

// Bug-report mailto, pre-filled with the version the reporter is running.
// Derived rather than hardcoded: a literal once sat at 1.3.006 for ten
// releases, so every report arrived stamped with a version nobody was
// running.
export const BUG_REPORT_URL =
  `mailto:denver@madebyplume.com?subject=${encodeURIComponent("Murmur Bug Report")}` +
  `&body=${encodeURIComponent(
    `Version: ${LATEST_VERSION}\n\nWhat happened:\n\nSteps to reproduce:`
  )}`;
