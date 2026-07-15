/*
  WICKED REJECT BEATS — track manifest
  ------------------------------------
  Edit this file to add, remove, or update beats. index.html reads this
  array and builds the whole tracklist + audio players from it.

  FIELDS
    title    - track name
    bpm      - number
    key      - e.g. "F Minor"
    tags     - short genre/vibe tag shown next to BPM/key
    price    - string, shown as-is (e.g. "$30")
    preview  - direct URL to an MP3/WAV file (30-60s clip recommended)
    buyEmail - subject line used for the mailto Buy link

  HOSTING YOUR PREVIEW FILES
    The "preview" URL must point straight at an audio file the browser
    can stream — not a folder page or a "view" link.

    - Your own site / CDN: just use the direct file URL, e.g.
        https://yoursite.com/previews/denied-entry.mp3

    - Google Drive: a normal share link (drive.google.com/file/d/XXXX/view)
      will NOT play. Convert it to:
        https://drive.google.com/uc?export=download&id=XXXX
      (XXXX is the file ID from the share link). This works for small
      files but Drive can rate-limit or block hotlinking at scale —
      fine for a handful of previews, not ideal for heavy traffic.

    - Dropbox: take the normal share link and change the ending
      "?dl=0" to "?raw=1" — that gives a direct-stream URL.

    If in doubt, host previews on your own domain or a proper CDN
    (Cloudflare R2, Backblaze B2, S3) — most reliable for real traffic.
*/

const TRACKS = [
  { title: "Denied Entry",       bpm: 92,  key: "F Minor",  tags: "boom bap",  price: "$30", preview: "REPLACE_WITH_URL", buyEmail: "Denied Entry" },
  { title: "No Callback",        bpm: 140, key: "C# Minor", tags: "trap",      price: "$35", preview: "REPLACE_WITH_URL", buyEmail: "No Callback" },
  { title: "Return to Sender",   bpm: 86,  key: "G Minor",  tags: "boom bap",  price: "$30", preview: "REPLACE_WITH_URL", buyEmail: "Return to Sender" },
  { title: "Shelved",            bpm: 98,  key: "D Minor",  tags: "dark soul", price: "$30", preview: "REPLACE_WITH_URL", buyEmail: "Shelved" },
  { title: "Too Loud For Radio", bpm: 150, key: "A Minor",  tags: "drill",     price: "$40", preview: "REPLACE_WITH_URL", buyEmail: "Too Loud For Radio" },
  { title: "Second Opinion",     bpm: 90,  key: "Bb Minor", tags: "boom bap",  price: "$30", preview: "REPLACE_WITH_URL", buyEmail: "Second Opinion" },
  { title: "Blacklisted",        bpm: 128, key: "E Minor",  tags: "trap soul", price: "$35", preview: "REPLACE_WITH_URL", buyEmail: "Blacklisted" },
  { title: "Off the Roster",     bpm: 95,  key: "F# Minor", tags: "boom bap",  price: "$30", preview: "REPLACE_WITH_URL", buyEmail: "Off the Roster" },
];
