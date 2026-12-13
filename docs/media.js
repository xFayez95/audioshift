// Paths are relative to docs/index.html.
// Screenshot: { src: "media/x.webp" } or per language { src: { en: "…", ar: "…" } }
// Video: { src: "media/start.mp4", poster: "media/start.webp",
//   captions: [{ src: "media/start.en.vtt", lang: "en", label: "English" }] }
// Empty src hides the item: a video section with no videos is not shown.
// Receiver captures: gbquad4k, OpenATV 8.0.1.
// Tokens and account names are masked in every capture.
window.audioShiftMedia = {
  overview: { src: { en: "media/main-en.webp", ar: "media/main-ar.webp" } },
  sync: { src: { en: "media/sync-en.webp", ar: "media/sync-ar.webp" } },
  autosync: { src: "media/autosync-stages.webp" },
  sources: { src: { en: "media/layouts-en.webp", ar: "media/layouts-ar.webp" } },
  audiosource: { src: { en: "media/audio-source-en.webp", ar: "media/audio-source-ar.webp" } },
  providers: { src: { en: "media/web-playlists-en.webp", ar: "media/web-playlists-ar.webp" } },
  epg: { src: { en: "media/epg-en.webp", ar: "media/epg-ar.webp" } },
  web: { src: { en: "media/web-streams-en.webp", ar: "media/web-streams-ar.webp" } },
  appearance: { src: "media/appearance-en.webp" },
  setup: { src: { en: "media/setup-en.webp", ar: "media/setup-ar.webp" } },
  "quick-start": { src: "media/AudioShift-xFayez95-1080p.mp4", poster: "media/audioshift-video-poster.webp" },
  "sync-demo": { src: "" }, "web-demo": { src: "" }
};
