// userscript の @icon 定義。全スクリプトで共有し、ここだけを更新する。
const createSvgDataIcon = (svg: string) =>
  `data:image/svg+xml,${encodeURIComponent(svg)}`;

const createFaviconIcon = (domain: string) =>
  `https://www.google.com/s2/favicons?sz=64&domain=${domain}`;

export const userscriptIcons = {
  apkcube: createFaviconIcon("apkcube.com"),
  bilibili: createFaviconIcon("bilibili.com"),
  chatgpt: createFaviconIcon("chatgpt.com"),
  danime: createFaviconIcon("animestore.docomo.ne.jp"),
  fanbox: createFaviconIcon("fanbox.cc"),
  gifDirectLink: createSvgDataIcon(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#6d28d9"/>
  <rect x="13" y="13" width="30" height="30" rx="6" fill="#a78bfa"/>
  <rect x="21" y="21" width="30" height="30" rx="6" fill="#f5f3ff"/>
  <path d="M32 30v12l10-6z" fill="#6d28d9"/>
</svg>
`),
  huggingface: createFaviconIcon("huggingface.co"),
  imageCollector: createSvgDataIcon(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0f766e"/>
  <path d="M14 18h36v25H14z" fill="#ecfeff"/>
  <path d="M18 38l9-10 7 7 5-6 9 9v3H18z" fill="#14b8a6"/>
  <circle cx="42" cy="25" r="4" fill="#f59e0b"/>
  <path d="M32 46V24" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  <path d="M23 37l9 10 9-10" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`),
  imgur: createFaviconIcon("imgur.com"),
  khinsider: createFaviconIcon("downloads.khinsider.com"),
  mangaViewer: createSvgDataIcon(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#2563eb"/>
  <path d="M13 17c7-3 13-3 19 2v32c-6-5-12-6-19-2z" fill="#eff6ff"/>
  <path d="M32 19c6-5 12-5 19-2v32c-7-4-13-3-19 2z" fill="#dbeafe"/>
  <path d="M32 19v32" stroke="#1e40af" stroke-width="3" stroke-linecap="round"/>
  <path d="M18 26c3-1 6-1 9 1M18 34c3-1 6-1 9 1M37 27c3-1 6-1 9 1M37 35c3-1 6-1 9 1" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/>
</svg>
`),
  nativeVideo: createFaviconIcon("videojs.com"),
  nico: createFaviconIcon("nicovideo.jp"),
  pageReload: createSvgDataIcon(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0f172a"/>
  <path d="M14 32a18 18 0 0 1 31-13" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
  <path d="M45 11v8h-8" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M50 32a18 18 0 0 1-31 13" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
  <path d="M19 53v-8h8" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`),
  trickcal: "https://trickcal.nossite.com/assets/favicons/favicon.png",
  twitter: createFaviconIcon("twitter.com"),
  videoScreenOff: createSvgDataIcon(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0f172a"/>
  <rect x="11" y="18" width="42" height="28" rx="5" fill="#e0f2fe"/>
  <path d="M28 25v14l12-7z" fill="#0f172a"/>
  <path d="M15 49 49 15" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
</svg>
`),
  videoSwipe: createSvgDataIcon(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0e7490"/>
  <rect x="14" y="12" width="36" height="22" rx="5" fill="#cffafe"/>
  <path d="M32 52V38" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
  <path d="M24 45l8-7 8 7" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`),
  x: createFaviconIcon("x.com"),
  yahooMail: createFaviconIcon("mail.yahoo.co.jp"),
  youtube: createFaviconIcon("youtube.com"),
} as const;
