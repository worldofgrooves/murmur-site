// Public release history, newest first.
//
// One entry per public release. Closely spaced versions that shipped as
// one story are grouped into a single entry with a version range. Dates are
// the day the download button began serving that version; the version line
// is monotonic from the site's launch (1.2.4) onward, so entries are ordered
// by date. Earlier pre-launch builds are intentionally not listed.
//
// Add an entry here whenever LATEST_VERSION in page.tsx is bumped.

export type Release = {
  /** Displayed version, or a range for grouped releases. */
  version: string;
  /** Anchor id on /changelog, e.g. "v1-4-022". */
  anchor: string;
  /** ISO date the release went public. */
  date: string;
  title: string;
  summary: string;
  changes: string[];
};

export const RELEASES: Release[] = [
  {
    version: "1.4.034",
    anchor: "v1-4-034",
    date: "2026-12-18",
    title: "No more stray line breaks, smarter names",
    summary: "Murmur stops learning paragraph breaks as corrections, and names you teach it now catch their sound-alike misspellings.",
    changes: [
      "Fixed stray line breaks and odd words appearing mid-dictation: a paragraph break added while editing is no longer learned as a correction, and ones already learned are removed.",
      "Names in your dictionary now catch misspellings that sound the same, without a separate entry for each. Real words and names that merely sound similar are left alone.",
    ],
  },
  {
    version: "1.4.033",
    anchor: "v1-4-033",
    date: "2026-12-17",
    title: "Keeps more of what you meant",
    summary: "Filler removal no longer trims real words, Murmur's log stops recording your words, and a few rare problems are fixed.",
    changes: [
      "Filler removal keeps \"err\" when it's a verb, \"uh uh\" when it means no, and email addresses that start with \"um\" or \"ah\".",
      "A plain \"mm-hmm\" reply is typed instead of thrown away.",
      "Murmur's log records only the lengths of dictionary words and corrections, never the words.",
      "A long run of \"um\"s from a stuck microphone is cleaned up instantly.",
      "Fixed a rare crash when a sentence started with \"ß\".",
      "Problem reports are sent in the background, so the hotkey never stalls while one goes out.",
    ],
  },
  {
    version: "1.4.031",
    anchor: "v1-4-031",
    date: "2026-12-08",
    title: "Clean text, and Screens 5 works",
    summary: "Filler sounds are removed again, and dictating into Screens 5 types your words instead of a stray “v”.",
    changes: [
      "Filler sounds are gone again. “Um”, “uh”, “er”, “hmm” and their kin are removed from every dictation, and the commas and capitals around them are fixed up. Real words like “like”, “so” and “you know” are left exactly as you said them, and so are “uh-huh” and “mm-hmm”.",
      "A dictation that was nothing but filler sounds types nothing. If it might have been mumbled speech, the recording is kept in Recent so you can retry it.",
      "Dictating into Screens 5 works: Murmur types your words into the remote machine instead of leaving a stray “v”. AnyDesk, RustDesk and UTM are recognized correctly too.",
      "Saying just “press enter” no longer shows a false “Paste failed” message.",
      "Murmur no longer reports a failed update when your Mac was simply offline during an update check. Reports still never include what you dictate.",
      "Murmur’s log no longer records the words you replace with “change X to Y”; it keeps only their length.",
    ],
  },
  {
    version: "1.4.028",
    anchor: "v1-4-028",
    date: "2026-11-26",
    title: "Updates install themselves",
    summary: "New versions install while you’re away from your Mac, and failed updates get reported.",
    changes: [
      "Updates now install themselves. When a new version of Murmur is ready, it installs the next time you step away from your Mac for ten minutes, and Murmur reopens on the new version within seconds. It never interrupts a dictation, and it doesn’t install while you’re using your Mac. You can still update right away from the “Relaunch to update” button, and turning off automatic updates in Settings turns this off too.",
      "If an update ever fails to download or install, Murmur now reports it, so a Mac that has quietly stopped updating gets noticed and fixed. Reports still never include what you dictate.",
    ],
  },
  {
    version: "1.4.027",
    anchor: "v1-4-027",
    date: "2026-11-21",
    title: "No more freeze before a paste",
    summary: "A slow clipboard can no longer lock Murmur up, and dictionary sync settles down.",
    changes: [
      "Fixed a freeze after dictating. If the app you last copied from was slow to hand over its clipboard contents, Murmur could lock up for several seconds before pasting, and typing anywhere on your Mac stalled with it. Murmur now waits half a second at most. If the clipboard still isn’t ready, it types your words in instead of pasting, and leaves your clipboard exactly as it was.",
      "Dictionary sync is quieter. A dictionary entry that iCloud and this Mac disagreed about was being re-sent every five minutes, indefinitely. Sync now settles and stays idle until something actually changes.",
      "Better diagnostics: hang and crash reports now identify where in Murmur the problem happened, so fixes can be targeted. Reports still never include what you dictate.",
    ],
  },
  {
    version: "1.4.025",
    anchor: "v1-4-025",
    date: "2026-11-13",
    title: "Whisper to dictate",
    summary: "Very soft speech is picked up, and misheard whispered words are fixed from context.",
    changes: [
      "Whisper to dictate: Murmur measures each recording against its own background, so very soft speech is picked up instead of mistaken for silence, and the end of a whispered dictation is no longer trimmed off.",
      "A quiet recording that comes back without words is kept in Recent, so you can Retry it instead of losing it.",
      "Misheard whispers get fixed from context: a word Whisper mishears (\u201crelease coats\u201d for \u201crelease notes\u201d) is swapped for the similar-sounding word the sentence needs. Only clear sound-alike swaps are made, never negations, numbers, or added words, and normal-voice dictation is untouched. Uses your Groq key; turn it off in Settings.",
    ],
  },
  {
    version: "1.4.024",
    anchor: "v1-4-024",
    date: "2026-11-07",
    title: "See your words as you speak",
    summary: "Live preview, quiet-speech fix, failed-dictation retry, snippets, and cleaner transcriptions.",
    changes: [
      "New: a live preview above the pill shows what Murmur is hearing while you dictate. Runs entirely on your Mac; the final text still comes from Murmur\u2019s full transcription. Turn it off in Settings \u203a General.",
      "Quiet dictation works. Speaking softly \u2014 late at night, say \u2014 no longer gets mistaken for silence and dropped.",
      "Never lose a dictation. If a dictation fails to transcribe, Murmur keeps the recording on your Mac for up to a week. Open Recent and press Retry \u2014 the words are copied to your clipboard.",
      "New: Snippets. Say a trigger phrase like \u201cmy email\u201d on its own and Murmur types what you stored \u2014 addresses, phone numbers, whole signatures. Find them in the new Snippets tab.",
      "Optional: press Enter to finish a hands-free dictation and paste it. Turn it on in Settings \u203a Hotkeys.",
      "Fewer stray words at the end of a dictation. A \u201cThank you.\u201d or \u201cOkay.\u201d that you didn\u2019t say is now removed; one you did say is kept.",
      "Long recordings get more time to transcribe instead of timing out.",
    ],
  },
  {
    version: "1.4.022",
    anchor: "v1-4-022",
    date: "2026-09-16",
    title: "Paste what you copied, not what you said",
    summary: "Your clipboard is back the instant you press ⌘V, and the ghost sign-off is gone.",
    changes: [
      "Press ⌘V right after a dictation and you get what you copied. Murmur used to hand your clipboard back on a two-second timer, so a quick paste gave you the dictation instead.",
      "The stray “Thank you.” at the end of dictations is gone. Murmur removes it only when the recording ended in a pause, so a “Thank you.” you actually said stays put.",
    ],
  },
  {
    version: "1.4.020",
    anchor: "v1-4-020",
    date: "2026-09-09",
    title: "Corrections that stick the first time",
    summary: "Auto-learn now learns from a single fix, and your clipboard survives syncing.",
    changes: [
      "Auto-learn remembers a correction the first time you make it. It used to need the same fix three times, so a handful of corrected names taught it nothing. Undo Last Auto-Learn is in the Dictionary tab.",
      "Your clipboard comes back reliably after a dictation, even when Universal Clipboard or a screen-sharing app touches it in the meantime.",
      "Murmur now reports failure diagnostics — error types and timings, never your words — so problems get fixed without you having to report them.",
    ],
  },
  {
    version: "1.4.017",
    anchor: "v1-4-017",
    date: "2026-07-31",
    title: "Screen Sharing dictation, restored",
    summary: "Dictating into a remote Mac works reliably again.",
    changes: [
      "Dictation into Apple Screen Sharing is reliable again after a regression in the previous release.",
    ],
  },
  {
    version: "1.4.011 – 1.4.013",
    anchor: "v1-4-013",
    date: "2026-07-30",
    title: "Push-to-talk that can’t get stuck",
    summary: "Murmur recovers when an app swallows your key release, and you can reset a stuck dictation.",
    changes: [
      "A dropped key release no longer leaves a recording running and blocking every dictation after it. Recovery now covers key-combo hotkeys and the Fn tap that ends a hands-free session.",
      "New: Reset Dictation. Right-click the menubar icon while a dictation is in flight to return Murmur to idle.",
      "Murmur’s own typing can no longer cut short a recording you’ve just started.",
    ],
  },
  {
    version: "1.4.010",
    anchor: "v1-4-010",
    date: "2026-07-20",
    title: "Never lose a sentence",
    summary: "Push-to-talk survives busy apps, and Murmur always tells you when nothing was typed.",
    changes: [
      "Push-to-talk finishes cleanly even when a busy app, like a screen-sharing client, swallows the Fn key release.",
      "Murmur never drops a dictation silently: if nothing is typed, it tells you why. Short clips with real speech now transcribe instead of being discarded as too short.",
    ],
  },
  {
    version: "1.4.007 – 1.4.008",
    anchor: "v1-4-008",
    date: "2026-07-11",
    title: "Dictate into remote desktops",
    summary: "Murmur types straight into screen-sharing and remote-desktop windows.",
    changes: [
      "New: dictation works in Screen Sharing, Microsoft Remote Desktop, Jump Desktop, VNC Viewer, TeamViewer, AnyDesk, RustDesk, Parsec and VM consoles — places pasting can’t reach. Murmur types the text instead.",
      "Characters arrive correctly in remote apps that forward keys by position rather than by character.",
    ],
  },
  {
    version: "1.4.006",
    anchor: "v1-4-006",
    date: "2026-07-10",
    title: "Steadier under the hood",
    summary: "Clipboard, sync and cleanup fixes you’ll mostly never notice.",
    changes: [
      "Your clipboard is restored after a dictation without overwriting anything you copied in the meantime, including during back-to-back dictations.",
      "Dictionary edits and deletions sync correctly across your Macs, even if one was offline.",
      "Starting the local cleanup model no longer delays the dictation being pasted.",
      "The phantom-word filter no longer removes real short dictations.",
      "The Fast Whisper model now works on Intel Macs.",
    ],
  },
  {
    version: "1.4.005",
    anchor: "v1-4-005",
    date: "2026-07-02",
    title: "Voice commands that do what you say",
    summary: "Spoken line breaks, “press enter” and command-like sentences all behave.",
    changes: [
      "“New line” and “new paragraph” insert real line breaks.",
      "“Press enter” works even when the transcript ends in punctuation.",
      "Sentences that merely sound like a correction — “switch the deployment to staging” — are typed instead of dropped.",
      "Email addresses, domains and filenames keep their capitalization.",
      "The Fast / Accurate model setting now actually changes the model.",
      "Murmur no longer writes your dictated text to its log file.",
    ],
  },
  {
    version: "1.4.004",
    anchor: "v1-4-004",
    date: "2026-06-24",
    title: "Groq cleanup, cleaner lists",
    summary: "Groq can tidy your text, and numbered lists format correctly.",
    changes: [
      "Groq can now run the optional cleanup pass, not just transcription.",
      "Dictated numbered lists land on separate lines; ordinary sentences that contain numbers aren’t reflowed.",
      "The cleanup pass no longer shortens long dictations.",
    ],
  },
  {
    version: "1.4.002",
    anchor: "v1-4-002",
    date: "2026-06-22",
    title: "Fewer phantom words",
    summary: "One-word ghosts from silent recordings are filtered out.",
    changes: [
      "Silent recordings no longer produce a stray “Yes.”, “Yeah.” or “You.”",
    ],
  },
  {
    version: "1.4.0 – 1.4.001",
    anchor: "v1-4-001",
    date: "2026-06-21",
    title: "Native on Intel Macs",
    summary: "One download now runs natively on Apple Silicon and Intel, with nothing else to install.",
    changes: [
      "Murmur is now a universal app: it runs natively on Intel Macs as well as Apple Silicon.",
      "The transcription engine ships inside the app, so Homebrew is no longer required.",
    ],
  },
  {
    version: "1.3.003 – 1.3.006",
    anchor: "v1-3-006",
    date: "2026-06-17",
    title: "Safer end-of-dictation cleanup",
    summary: "Stray sign-offs are removed without ever cutting off your last words.",
    changes: [
      "A recording that’s nothing but a stray “Thank you.” or “Okay.” is removed, while real speech that ends with those words is never touched.",
      "Long pauses at the end of a recording are trimmed with conservative settings, so your last words are never cut off.",
      "Dictated numbered lists are placed on separate lines, and only genuine lists are reformatted.",
    ],
  },
  {
    version: "1.3.0",
    anchor: "v1-3-0",
    date: "2026-06-13",
    title: "A guided first run",
    summary: "A short setup tour, better vocabulary matching and Groq as the cloud engine.",
    changes: [
      "New first-run setup walks you through choosing a transcription engine, adding a Groq key and turning on cleanup.",
      "Groq replaces OpenAI as the cloud transcription engine.",
      "Custom vocabulary catches split and hyphenated mishearings.",
      "Fixed a possible crash when reading the cursor position in some apps.",
    ],
  },
  {
    version: "1.2.5 – 1.2.506",
    anchor: "v1-2-506",
    date: "2026-06-05",
    title: "Groq and custom vocabulary",
    summary: "A faster cloud engine, and words Murmur should always get right.",
    changes: [
      "Groq is available as a transcription engine.",
      "Custom vocabulary: teach Murmur words it should always recognize.",
      "“Check for Updates” now opens an update that was already found in the background.",
    ],
  },
  {
    version: "1.2.4 – 1.2.43",
    anchor: "v1-2-43",
    date: "2026-06-04",
    title: "Public launch",
    summary: "Murmur’s first public releases.",
    changes: [
      "Press Escape to cancel a recording.",
      "Tap Fn on its own to finish a hands-free recording.",
      "Hover the recording pill for hints; tap × to cancel or ✓ to finish.",
      "Cancelling shows a three-second Undo.",
    ],
  },
];

/** "2026-09-16" → "Sep 16, 2026", rendered identically on every server. */
export function formatReleaseDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
