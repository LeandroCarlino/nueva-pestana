(() => {
  "use strict";

  const KEYS = {
    prefs: "np_prefs_v3",
    engine: "np_search_engine",
    shortcuts: "np_shortcuts_v3",
    groups: "np_groups_v1",
    activeGroup: "np_active_group",
    tasks: "np_tasks",
    notes: "np_notes",
    wallpaper: "np_wallpaper_data",
    weatherCache: "np_weather_cache_v1",
  };

  const LIGHT_THEMES = new Set(["papel", "brisa"]);

  const BUILTIN_WALLPAPERS = {
    mountains: "wallpapers/mountains.webp",
    forest: "wallpapers/forest.webp",
    kyoto: "wallpapers/kyoto.webp",
    waves: "wallpapers/waves.webp",
    cosmos: "wallpapers/cosmos.webp",
    dunes: "wallpapers/dunes.webp",
  };

  const DEFAULT_PREFS = {
    theme: "obsidiana",
    fx: "none",
    bgPreset: "",
    shortcutCols: 4,
    name: "",
    mantra: "",
    city: "Buenos Aires",
    bgDim: 40,
    showClock: true,
    showSeconds: false,
    showDayProgress: true,
    showWeather: true,
    showSearch: true,
    showShortcuts: true,
    showNotes: true,
  };

  const DEFAULT_GROUPS = ["Diario", "Redes", "IA y Dev"];

  // Íconos vectoriales originales con colores de marca, 100% offline.
  // Ordenados de subdominios más específicos a dominios generales.
  const GMAIL_SVG = () =>
    `<svg viewBox="0 0 24 24"><path fill="#EA4335" d="M4 7.5 12 13l8-5.5V6a2 2 0 0 0-2-2h-.5L12 8.2 6.5 4H6a2 2 0 0 0-2 2v1.5Z"/><path fill="#4285F4" d="M2 8v10a2 2 0 0 0 2 2h2V10.4L2 7.5V8Z"/><path fill="#34A853" d="M22 8v10a2 2 0 0 1-2 2h-2V10.4l4-2.9V8Z"/><path fill="#FBBC05" d="M20 4h-1.2L12 9.1 5.2 4H4a2 2 0 0 0-2 2v1.5l10 7.1 10-7.1V6a2 2 0 0 0-2-2Z" opacity="0.22"/><path fill="#C5221F" d="M2 6a2 2 0 0 1 2-2h1.2L12 9.1 18.8 4H20a2 2 0 0 1 2 2v1.8L12 14.7 2 7.8V6Z"/></svg>`;

  const TELEGRAM_SVG = () =>
    `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#229ED9"/><path fill="#FFF" d="m17.3 7.6-2 9.4c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-3 5.4-4.9c.2-.2 0-.3-.3-.1l-6.7 4.2-2.9-.9c-.6-.2-.6-.6.1-.9l11.2-4.3c.5-.2 1 .1.9.5Z"/></svg>`;

  const SITE_ICON_LIST = [
    [
      "gemini.google.com",
      (id) =>
        `<svg viewBox="0 0 24 24"><defs><linearGradient id="gem-${id}" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#4285F4"/><stop offset="52%" stop-color="#9B72CB"/><stop offset="100%" stop-color="#D96570"/></linearGradient></defs><path fill="url(#gem-${id})" d="M12 1.8C13.3 8 16 10.7 22.2 12 16 13.3 13.3 16 12 22.2 10.7 16 8 13.3 1.8 12 8 10.7 10.7 8 12 1.8Z"/></svg>`,
    ],
    ["mail.google.com", GMAIL_SVG],
    ["gmail.com", GMAIL_SVG],
    [
      "drive.google.com",
      () =>
        `<svg viewBox="0 0 24 24"><path fill="#0F9D58" d="M8.5 3.5 2 14.8l3.2 5.5 6.5-11.3L8.5 3.5Z"/><path fill="#F4B400" d="M15.5 3.5h-7l6.5 11.3h7L15.5 3.5Z"/><path fill="#4285F4" d="M8.5 14.8 5.2 20.3h13.6L22 14.8H8.5Z"/></svg>`,
    ],
    [
      "docs.google.com",
      () =>
        `<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path fill="#A1C2FA" d="M14 2v5h5l-5-5Z"/><path fill="#FFF" d="M7.5 11h9v1.5h-9zm0 3h9v1.5h-9zm0 3h6v1.5h-6z"/></svg>`,
    ],
    [
      "google.com",
      () =>
        `<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.5c-.2 1.3-1 2.4-2.1 3.1v2.6h3.4c2-1.8 3-4.5 3-7.6Z"/><path fill="#34A853" d="M12 22c2.8 0 5.1-.9 6.8-2.5l-3.4-2.6c-.9.6-2.1 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H2.8v2.7A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.3 13.7a6 6 0 0 1 0-3.4V7.6H2.8a10 10 0 0 0 0 8.8l3.5-2.7Z"/><path fill="#EA4335" d="M12 6.1c1.5 0 2.9.5 3.9 1.5l2.9-2.9A10 10 0 0 0 2.8 7.6l3.5 2.7c.8-2.4 3.1-4.2 5.7-4.2Z"/></svg>`,
    ],
    [
      "whatsapp.com",
      () =>
        `<svg viewBox="0 0 24 24"><path fill="#25D366" d="M12 2a9.9 9.9 0 0 0-8.6 14.9L2 22l5.3-1.4A10 10 0 1 0 12 2Z"/><path fill="#FFF" d="M17.2 14.5c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-1.5-.7-2.6-1.8-3.4-3.2-.2-.3 0-.4.1-.6l.5-.6c.2-.2.2-.4.3-.6 0-.2 0-.4-.1-.6l-.9-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.3 4.7 2 .8 2.8.9 3.8.7.6-.1 1.6-.7 1.9-1.3.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3Z"/></svg>`,
    ],
    [
      "mercadolibre.",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5.5" fill="#FFE600"/><path fill="none" stroke="#2D3277" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M6.5 9.8h11l-.9 7.8a1.4 1.4 0 0 1-1.4 1.2H8.8a1.4 1.4 0 0 1-1.4-1.2l-.9-7.8Z"/><path fill="none" stroke="#2D3277" stroke-width="1.8" stroke-linecap="round" d="M9.4 9.8V8.2a2.6 2.6 0 0 1 5.2 0v1.6"/></svg>`,
    ],
    [
      "mercadopago.",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5.5" fill="#009EE3"/><path fill="none" stroke="#FFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M6.5 13.5c2 2 4.5 2 5.5 0 1 2 3.5 2 5.5 0"/><circle cx="12" cy="9.5" r="2.2" fill="#FFF"/></svg>`,
    ],
    [
      "linkedin.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0A66C2"/><path fill="#FFF" d="M6.5 10h2.4v7.5H6.5V10Zm1.2-3.9a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8ZM10.8 10h2.3v1h.1c.3-.6 1.1-1.3 2.4-1.3 2.5 0 3 1.7 3 3.9v3.9h-2.4v-3.5c0-.8 0-1.9-1.2-1.9s-1.4.9-1.4 1.8v3.6h-2.4V10Z"/></svg>`,
    ],
    [
      "youtube.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#FF0000"/><polygon points="9.8 8.7 16 12 9.8 15.3" fill="#FFF"/></svg>`,
    ],
    [
      "youtu.be",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#FF0000"/><polygon points="9.8 8.7 16 12 9.8 15.3" fill="#FFF"/></svg>`,
    ],
    [
      "spotify.com",
      () =>
        `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1DB954"/><path fill="none" stroke="#121212" stroke-width="1.9" stroke-linecap="round" d="M7 9.6c3.2-1 7-.8 10 .8M7.9 12.8c2.6-.8 5.6-.6 8 .7M8.8 15.8c2-.5 4.2-.4 6 .5"/></svg>`,
    ],
    [
      "instagram.com",
      (id) =>
        `<svg viewBox="0 0 24 24"><defs><radialGradient id="ig-${id}" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#FDF497"/><stop offset="8%" stop-color="#FDF497"/><stop offset="45%" stop-color="#FD5949"/><stop offset="68%" stop-color="#D6249F"/><stop offset="100%" stop-color="#285AEB"/></radialGradient></defs><rect x="2" y="2" width="20" height="20" rx="5.8" fill="url(#ig-${id})"/><rect x="5.6" y="5.6" width="12.8" height="12.8" rx="3.8" fill="none" stroke="#FFF" stroke-width="1.7"/><circle cx="12" cy="12" r="3.1" fill="none" stroke="#FFF" stroke-width="1.7"/><circle cx="15.8" cy="8.2" r="1" fill="#FFF"/></svg>`,
    ],
    [
      "facebook.com",
      () =>
        `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1877F2"/><path fill="#FFF" d="M15.4 12.8l.4-2.8h-2.7V8.2c0-.8.4-1.5 1.6-1.5H16V4.3s-1.1-.2-2.2-.2c-2.3 0-3.8 1.4-3.8 3.9V10H7.5v2.8H10v7.1a10.2 10.2 0 0 0 3.1 0v-7.1h2.3Z"/></svg>`,
    ],
    [
      "x.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#111114"/><path fill="#FFF" d="M16.9 5.5h2.2l-4.8 5.5 5.7 7.5h-4.4l-3.5-4.5-4 4.5H5.9l5.1-5.9-5.4-7.1h4.6l3.1 4.1 3.6-4.1Zm-.8 11.7h1.2L8.9 6.8H7.6l8.5 10.4Z"/></svg>`,
    ],
    [
      "twitter.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#111114"/><path fill="#FFF" d="M16.9 5.5h2.2l-4.8 5.5 5.7 7.5h-4.4l-3.5-4.5-4 4.5H5.9l5.1-5.9-5.4-7.1h4.6l3.1 4.1 3.6-4.1Zm-.8 11.7h1.2L8.9 6.8H7.6l8.5 10.4Z"/></svg>`,
    ],
    [
      "twitch.tv",
      () =>
        `<svg viewBox="0 0 24 24"><path fill="#9146FF" d="M4.2 2.5 2.5 6.8v12.5h4.6V22l2.9-2.7h3.8l5.7-5.7V2.5H4.2Z"/><path fill="#FFF" d="M18 12.8 15.2 15.6H11l-2.5 2.4v-2.4H5.3V4.3H18v8.5Z"/><path fill="#9146FF" d="M14.3 7.2h1.6v4.6h-1.6V7.2Zm-4.2 0h1.6v4.6h-1.6V7.2Z"/></svg>`,
    ],
    [
      "kick.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#111518"/><path fill="#53FC18" d="M6.5 5.5h3.8v4.2h1.4V7.6h1.9V5.5h3.9v4.1h-2v1.9h-1.9v1h1.9v1.9h2v4.1h-3.9v-2.1h-1.9v-2.1h-1.4v4.2H6.5V5.5Z"/></svg>`,
    ],
    [
      "chatgpt.com",
      () =>
        `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#10A37F"/><path fill="none" stroke="#FFF" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" d="M12 5.4a3.1 3.1 0 0 1 3 2.3 3.1 3.1 0 0 1 2.7 4.4 3.1 3.1 0 0 1-1.2 4.9 3.1 3.1 0 0 1-4.5 1.6A3.1 3.1 0 0 1 7.5 17a3.1 3.1 0 0 1-1.2-4.9A3.1 3.1 0 0 1 9 7.7a3.1 3.1 0 0 1 3-2.3Z"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#FFF" stroke-width="1.5"/></svg>`,
    ],
    [
      "openai.com",
      () =>
        `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#10A37F"/><path fill="none" stroke="#FFF" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" d="M12 5.4a3.1 3.1 0 0 1 3 2.3 3.1 3.1 0 0 1 2.7 4.4 3.1 3.1 0 0 1-1.2 4.9 3.1 3.1 0 0 1-4.5 1.6A3.1 3.1 0 0 1 7.5 17a3.1 3.1 0 0 1-1.2-4.9A3.1 3.1 0 0 1 9 7.7a3.1 3.1 0 0 1 3-2.3Z"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#FFF" stroke-width="1.5"/></svg>`,
    ],
    [
      "claude.ai",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5.5" fill="#D97757"/><path fill="none" stroke="#FFF" stroke-width="1.9" stroke-linecap="round" d="M12 5.5v13M5.5 12h13M7.4 7.4l9.2 9.2M16.6 7.4l-9.2 9.2"/></svg>`,
    ],
    [
      "github.com",
      () =>
        `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#24292F"/><path fill="#FFF" fill-rule="evenodd" clip-rule="evenodd" d="M12 5.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.47-.15.47-.33v-1.28c-1.9.41-2.3-.81-2.3-.81-.31-.79-.76-1-.76-1-.62-.42.05-.41.05-.41.69.05 1.05.71 1.05.71.61 1.05 1.6.75 1.99.57.06-.44.24-.75.43-.92-1.52-.17-3.11-.76-3.11-3.38 0-.75.27-1.36.7-1.84-.07-.17-.3-.87.07-1.81 0 0 .58-.19 1.88.7a6.5 6.5 0 0 1 3.42 0c1.3-.89 1.88-.7 1.88-.7.37.94.14 1.64.07 1.81.44.48.7 1.09.7 1.84 0 2.63-1.6 3.21-3.12 3.38.25.21.46.63.46 1.27v1.88c0 .18.12.39.47.33A6.8 6.8 0 0 0 12 5.2Z"/></svg>`,
    ],
    [
      "discord.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5.5" fill="#5865F2"/><path fill="#FFF" d="M16.9 7.8a11 11 0 0 0-2.7-.8l-.3.7a10 10 0 0 0-3.8 0l-.3-.7a11 11 0 0 0-2.7.8C5.4 10.4 4.9 13 5.2 15.5a11.3 11.3 0 0 0 3.3 1.7l.7-1.1a7.4 7.4 0 0 1-1.1-.5l.3-.2a7.9 7.9 0 0 0 7.2 0l.3.2c-.4.2-.7.4-1.1.5l.7 1.1a11.3 11.3 0 0 0 3.3-1.7c.3-2.9-.5-5.5-1.9-7.7ZM9.8 14c-.6 0-1.1-.6-1.1-1.3s.5-1.3 1.1-1.3 1.1.6 1.1 1.3-.5 1.3-1.1 1.3Zm4.4 0c-.6 0-1.1-.6-1.1-1.3s.5-1.3 1.1-1.3 1.1.6 1.1 1.3-.5 1.3-1.1 1.3Z"/></svg>`,
    ],
    [
      "steampowered.com",
      (id) =>
        `<svg viewBox="0 0 24 24"><defs><linearGradient id="st-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1B2838"/><stop offset="100%" stop-color="#2A475E"/></linearGradient></defs><circle cx="12" cy="12" r="10" fill="url(#st-${id})"/><circle cx="15" cy="9.3" r="2.7" fill="none" stroke="#FFF" stroke-width="1.6"/><circle cx="15" cy="9.3" r="1.1" fill="#FFF"/><circle cx="9.2" cy="14.7" r="2.2" fill="none" stroke="#FFF" stroke-width="1.5"/><path stroke="#FFF" stroke-width="2" stroke-linecap="round" d="M13 11 10.8 13.4M2.5 12.2l5 2"/></svg>`,
    ],
    [
      "netflix.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#141414"/><path fill="#B20710" d="M7.5 5.5h2.6v13H7.5zM13.9 5.5h2.6v13h-2.6z"/><path fill="#E50914" d="M7.5 5.5h2.6l6.4 13h-2.6z"/></svg>`,
    ],
    [
      "reddit.com",
      () =>
        `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF4500"/><circle cx="12" cy="13.5" r="5" fill="#FFF"/><circle cx="10.2" cy="13" r="0.9" fill="#FF4500"/><circle cx="13.8" cy="13" r="0.9" fill="#FF4500"/><path fill="none" stroke="#FFF" stroke-width="1.4" stroke-linecap="round" d="M12 8.5 13.5 6l2.4.5"/><circle cx="16.4" cy="6.6" r="1.1" fill="#FFF"/><path fill="none" stroke="#FF4500" stroke-width="1.2" stroke-linecap="round" d="M10.2 15.6c1 .7 2.6.7 3.6 0"/></svg>`,
    ],
    ["telegram.org", TELEGRAM_SVG],
    ["t.me", TELEGRAM_SVG],
    [
      "figma.com",
      () =>
        `<svg viewBox="0 0 24 24"><path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6Z"/><path fill="#FF7262" d="M12 3h3.5a3 3 0 0 1 0 6H12V3Z"/><path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6Z"/><circle cx="15" cy="12" r="3" fill="#1ABCFE"/><path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z"/></svg>`,
    ],
    [
      "notion.so",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#F7F7F7"/><path fill="#191919" d="M7.5 17.5V6.5h2.2l5 7.4V6.5h2v11h-2.1l-5.1-7.5v7.5h-2Z"/></svg>`,
    ],
    [
      "tiktok.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#0B0B0E"/><path fill="#25F4EE" d="M14.3 6.2c.6 1.2 1.7 2 3 2.1v2.2a5.3 5.3 0 0 1-3-.9v4.2a4.3 4.3 0 1 1-3.7-4.2v2.3a2 2 0 1 0 1.4 1.9V6.2h2.3Z" transform="translate(-0.6 -0.4)"/><path fill="#FE2C55" d="M14.3 6.2c.6 1.2 1.7 2 3 2.1v2.2a5.3 5.3 0 0 1-3-.9v4.2a4.3 4.3 0 1 1-3.7-4.2v2.3a2 2 0 1 0 1.4 1.9V6.2h2.3Z" transform="translate(0.6 0.4)"/><path fill="#FFF" d="M14.3 6.2c.6 1.2 1.7 2 3 2.1v2.2a5.3 5.3 0 0 1-3-.9v4.2a4.3 4.3 0 1 1-3.7-4.2v2.3a2 2 0 1 0 1.4 1.9V6.2h2.3Z"/></svg>`,
    ],
    [
      "amazon.",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#232F3E"/><path fill="#FFF" d="M13.6 13.7c-.4.4-1.1.7-1.9.7-1.2 0-2-.7-2-1.8 0-1.5 1.3-2.2 3.6-2.2h.3v-.5c0-.8-.5-1.2-1.4-1.2-.7 0-1.3.2-1.9.6l-.6-1.3c.8-.5 1.8-.8 2.9-.8 2 0 3.1 1 3.1 2.9v4.1h-1.8l-.3-.5Zm0-2.1h-.4c-1.1 0-1.6.3-1.6 1 0 .5.4.8 1 .8.6 0 1-.4 1-1.1v-.7Z"/><path fill="none" stroke="#FF9900" stroke-width="1.8" stroke-linecap="round" d="M6.3 16.5c3.2 1.9 7.8 2 11.2-.1"/><path fill="none" stroke="#FF9900" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="m16.2 15.8 1.6.4-.5 1.6"/></svg>`,
    ],
    [
      "primevideo.com",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5.5" fill="#00A8E1"/><polygon points="9.5 7.5 16.5 11.5 9.5 15.5" fill="#FFF"/><path fill="none" stroke="#FFF" stroke-width="1.6" stroke-linecap="round" d="M6.8 17.5c3 1.3 7.2 1.3 10.4 0"/></svg>`,
    ],
    [
      "stackoverflow.com",
      () =>
        `<svg viewBox="0 0 24 24"><path fill="#BCBBBB" d="M5 14.5h1.8V19h10.4v-4.5H19V21H5v-6.5Z"/><path fill="#F48024" d="M8.5 15.6h7v1.7h-7v-1.7Zm.3-2.9 6.9 1.4-.3 1.7-6.9-1.4.3-1.7Zm1-2.8 6.4 3-.7 1.6-6.4-3 .7-1.6Zm1.9-2.5 5.4 4.5-1.1 1.3-5.4-4.5 1.1-1.3Zm3.4-2.4 4.2 5.7-1.4 1-4.2-5.7 1.4-1Z"/></svg>`,
    ],
    [
      "wikipedia.org",
      () =>
        `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#F2F3F5"/><path fill="#202122" d="M5.2 7.2h2.4l2.2 6.8 1.6-4.7-.8-2.1h2.3l2.2 6.8 2.1-6.8h1.8l-3.3 9.8h-1.4l-2-5.9-2 5.9H8.8L5.2 7.2Z"/></svg>`,
    ],
  ];

  const MONO_PALETTE = [
    ["rgba(239, 68, 68, 0.18)", "#f87171"],
    ["rgba(249, 115, 22, 0.18)", "#fb923c"],
    ["rgba(234, 179, 8, 0.18)", "#facc15"],
    ["rgba(34, 197, 94, 0.18)", "#4ade80"],
    ["rgba(20, 184, 166, 0.18)", "#2dd4bf"],
    ["rgba(59, 130, 246, 0.18)", "#60a5fa"],
    ["rgba(139, 92, 246, 0.18)", "#a78bfa"],
    ["rgba(236, 72, 153, 0.18)", "#f472b6"],
  ];

  let svgUid = 0;

  function extractHost(url) {
    try {
      return new URL(normalizeUrl(url)).hostname.toLowerCase();
    } catch {
      return (url || "").toLowerCase().replace(/^https?:\/\//, "").split(/[/?#:]/)[0];
    }
  }

  function getSiteIconSvg(url) {
    const host = extractHost(url);
    if (!host) return null;
    for (const [key, builder] of SITE_ICON_LIST) {
      const matched = key.endsWith(".")
        ? host.startsWith(key) || host.includes(`.${key}`)
        : host === key || host.endsWith(`.${key}`);
      if (matched) {
        svgUid += 1;
        return builder(svgUid);
      }
    }
    return null;
  }

  function getMonogramColors(seed) {
    let hash = 0;
    const str = seed || "?";
    for (let i = 0; i < str.length; i += 1) {
      hash = (hash * 31 + str.charCodeAt(i)) | 0;
    }
    return MONO_PALETTE[Math.abs(hash) % MONO_PALETTE.length];
  }

  const ENGINES = {
    google: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
    duckduckgo: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`,
    youtube: (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
    github: (q) => `https://github.com/search?q=${encodeURIComponent(q)}`,
  };

  const DEFAULT_SHORTCUTS = [
    { id: "s1", name: "Google", url: "https://www.google.com", group: "Diario" },
    { id: "s2", name: "WhatsApp", url: "https://web.whatsapp.com", group: "Diario" },
    { id: "s3", name: "Mercado Libre", url: "https://www.mercadolibre.com.ar", group: "Diario" },
    { id: "s4", name: "LinkedIn", url: "https://www.linkedin.com/feed/", group: "Diario" },
    { id: "s5", name: "YouTube", url: "https://www.youtube.com", group: "Redes" },
    { id: "s6", name: "Spotify", url: "https://open.spotify.com", group: "Redes" },
    { id: "s7", name: "Instagram", url: "https://www.instagram.com", group: "Redes" },
    { id: "s8", name: "Facebook", url: "https://www.facebook.com", group: "Redes" },
    { id: "s9", name: "X", url: "https://x.com/home", group: "Redes" },
    { id: "s10", name: "Twitch", url: "https://www.twitch.tv", group: "Redes" },
    { id: "s11", name: "Kick", url: "https://kick.com", group: "Redes" },
    { id: "s12", name: "ChatGPT", url: "https://chatgpt.com", group: "IA y Dev" },
    { id: "s13", name: "Google Gemini", url: "https://gemini.google.com", group: "IA y Dev" },
    { id: "s14", name: "GitHub", url: "https://github.com", group: "IA y Dev" },
  ];

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  const COMMON_TLDS = new Set([
    "com", "org", "net", "edu", "gov", "mil", "int", "io", "dev", "app", "ai", "gg", "tv",
    "me", "co", "ar", "br", "cl", "uy", "mx", "es", "uk", "de", "fr", "it", "jp", "cn",
    "ru", "ca", "au", "us", "eu", "info", "biz", "xyz", "site", "online", "store", "tech",
    "cloud", "so", "sh", "fm", "ly", "be", "to", "cc", "live", "news", "pro", "page",
    "link", "wiki", "lat", "pe", "ec", "py", "bo", "ve",
  ]);

  function isValidIpv4(host) {
    const parts = host.split(".");
    if (parts.length !== 4) return false;
    return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
  }

  function normalizeUrl(raw) {
    const trimmed = (raw || "").trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    const hostPart = trimmed.split(/[/?#]/)[0].split(":")[0];
    if (/^localhost$/i.test(hostPart) || isValidIpv4(hostPart)) {
      return `http://${trimmed}`;
    }
    return `https://${trimmed}`;
  }

  function looksLikeUrl(input) {
    const s = (input || "").trim();
    if (!s || /\s/.test(s)) return false;
    if (/^https?:\/\//i.test(s)) return true;
    if (/^localhost(:\d{1,5})?([/?#].*)?$/i.test(s)) return true;
    const hostPortMatch = s.match(/^([^/?#:]+)(:\d{1,5})?([/?#].*)?$/);
    if (!hostPortMatch) return false;
    if (isValidIpv4(hostPortMatch[1])) return true;
    const domainMatch = s.match(/^([a-z0-9-]+\.)+([a-z]{2,24})(:\d{1,5})?([/?#].*)?$/i);
    if (!domainMatch) return false;
    return Boolean(domainMatch[3]) || COMMON_TLDS.has(domainMatch[2].toLowerCase());
  }

  // --- Preferencias ---
  let prefs = { ...DEFAULT_PREFS, ...loadJSON(KEYS.prefs, {}) };
  if (![4, 5, 6].includes(Number(prefs.shortcutCols))) prefs.shortcutCols = 4;

  const wallpaperLayer = document.getElementById("wallpaper-layer");
  const wallpaperDim = document.getElementById("wallpaper-dim");
  const auroraLayer = document.getElementById("aurora-layer");
  const fxCanvas = document.getElementById("fx-canvas");
  const grainLayer = document.getElementById("grain-layer");

  const widgetClock = document.getElementById("widget-clock");
  const widgetWeather = document.getElementById("widget-weather");
  const searchForm = document.getElementById("search-form");
  const widgetShortcuts = document.getElementById("widget-shortcuts");
  const notesBtn = document.getElementById("notes-btn");
  const notesBadge = document.getElementById("notes-badge");
  const mantraText = document.getElementById("mantra-text");
  const dayProgressWrap = document.getElementById("day-progress-wrap");
  const dayProgressFill = document.getElementById("day-progress-fill");
  const dayProgressLabel = document.getElementById("day-progress-label");
  const bgDimLabel = document.getElementById("bg-dim-label");
  const bgStatus = document.getElementById("bg-status");
  const weatherStatus = document.getElementById("weather-status");

  // --- Motor unificado de efectos ambientales en canvas ---
  const CANVAS_FX = new Set(["stars", "fireflies", "rain", "snow", "constellation"]);
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let fxRaf = null;
  let fxItems = [];
  let activeCanvasFx = null;
  let currentAppliedFx = null;
  let currentReducedMotion = reducedMotionQuery.matches;
  let fxWidth = 0;
  let fxHeight = 0;
  const pointer = { x: -9999, y: -9999, active: false };

  window.addEventListener("mousemove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  });

  window.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  function stopCanvasFx() {
    if (fxRaf) {
      cancelAnimationFrame(fxRaf);
      fxRaf = null;
    }
    activeCanvasFx = null;
    fxItems = [];
    fxCanvas.classList.add("hidden");
  }

  function seedCanvasFx(kind) {
    const area = fxWidth * fxHeight;
    if (kind === "stars") {
      const count = Math.min(110, Math.max(40, Math.floor(area / 17000)));
      fxItems = Array.from({ length: count }, () => ({
        x: Math.random() * fxWidth,
        y: Math.random() * fxHeight,
        r: Math.random() * 1.35 + 0.35,
        vy: Math.random() * 0.14 + 0.03,
        baseA: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008,
      }));
    } else if (kind === "fireflies") {
      const count = Math.min(42, Math.max(18, Math.floor(area / 45000)));
      fxItems = Array.from({ length: count }, () => ({
        x: Math.random() * fxWidth,
        y: Math.random() * fxHeight,
        r: Math.random() * 2.4 + 1.4,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.28 - 0.06,
        phase: Math.random() * Math.PI * 2,
        pulse: Math.random() * 0.022 + 0.01,
        warm: Math.random() > 0.25,
      }));
    } else if (kind === "rain") {
      const count = Math.min(130, Math.max(55, Math.floor(area / 14000)));
      fxItems = Array.from({ length: count }, () => ({
        x: Math.random() * fxWidth,
        y: Math.random() * fxHeight,
        len: Math.random() * 16 + 10,
        speed: Math.random() * 5.5 + 5.5,
        a: Math.random() * 0.22 + 0.1,
      }));
    } else if (kind === "snow") {
      const count = Math.min(95, Math.max(38, Math.floor(area / 19000)));
      fxItems = Array.from({ length: count }, () => ({
        x: Math.random() * fxWidth,
        y: Math.random() * fxHeight,
        r: Math.random() * 2.1 + 0.8,
        vy: Math.random() * 0.75 + 0.35,
        drift: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
        a: Math.random() * 0.48 + 0.22,
      }));
    } else if (kind === "constellation") {
      const count = Math.min(62, Math.max(28, Math.floor(area / 30000)));
      fxItems = Array.from({ length: count }, () => ({
        x: Math.random() * fxWidth,
        y: Math.random() * fxHeight,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.4 + 0.9,
      }));
    }
  }

  function resizeFxCanvas() {
    if (!activeCanvasFx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxWidth = window.innerWidth;
    fxHeight = window.innerHeight;
    fxCanvas.width = Math.round(fxWidth * dpr);
    fxCanvas.height = Math.round(fxHeight * dpr);
    fxCanvas.style.width = `${fxWidth}px`;
    fxCanvas.style.height = `${fxHeight}px`;
    const ctx = fxCanvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedCanvasFx(activeCanvasFx);
  }

  window.addEventListener("resize", resizeFxCanvas);

  function startCanvasFx(kind) {
    activeCanvasFx = kind;
    fxCanvas.classList.remove("hidden");
    resizeFxCanvas();
    const ctx = fxCanvas.getContext("2d");

    function tick() {
      if (!activeCanvasFx) return;
      if (document.hidden) {
        fxRaf = requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, fxWidth, fxHeight);
      const isLight = LIGHT_THEMES.has(prefs.theme);

      if (activeCanvasFx === "stars") {
        for (const s of fxItems) {
          s.y -= s.vy;
          s.phase += s.speed;
          if (s.y < -4) {
            s.y = fxHeight + 4;
            s.x = Math.random() * fxWidth;
          }
          const alpha = s.baseA * (0.65 + 0.35 * Math.sin(s.phase));
          ctx.fillStyle = isLight ? `rgba(35,45,65,${alpha * 0.45})` : `rgba(255,255,255,${alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (activeCanvasFx === "fireflies") {
        for (const f of fxItems) {
          f.phase += f.pulse;
          f.x += f.vx + Math.sin(f.phase * 0.7) * 0.25;
          f.y += f.vy + Math.cos(f.phase * 0.5) * 0.18;
          if (f.x < -20) f.x = fxWidth + 20;
          if (f.x > fxWidth + 20) f.x = -20;
          if (f.y < -20) f.y = fxHeight + 20;
          if (f.y > fxHeight + 20) f.y = -20;

          const glow = 0.22 + 0.58 * (0.5 + 0.5 * Math.sin(f.phase));
          const rad = f.r * 5.2;
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, rad);
          const rgb = f.warm ? "250, 214, 128" : "138, 224, 198";
          grad.addColorStop(0, `rgba(${rgb}, ${isLight ? glow * 0.65 : glow})`);
          grad.addColorStop(0.35, `rgba(${rgb}, ${glow * 0.32})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (activeCanvasFx === "rain") {
        ctx.lineWidth = 1;
        ctx.lineCap = "round";
        for (const r of fxItems) {
          r.y += r.speed;
          r.x -= r.speed * 0.16;
          if (r.y > fxHeight + 20 || r.x < -20) {
            r.y = -20 - Math.random() * 40;
            r.x = Math.random() * (fxWidth + 140);
          }
          ctx.strokeStyle = isLight ? `rgba(55, 80, 115, ${r.a * 0.9})` : `rgba(205, 226, 255, ${r.a})`;
          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x - r.len * 0.16, r.y + r.len);
          ctx.stroke();
        }
      } else if (activeCanvasFx === "snow") {
        for (const f of fxItems) {
          f.phase += 0.015;
          f.y += f.vy;
          f.x += Math.sin(f.phase) * f.drift;
          if (f.y > fxHeight + 8) {
            f.y = -8;
            f.x = Math.random() * fxWidth;
          }
          ctx.fillStyle = isLight ? `rgba(70, 95, 130, ${f.a * 0.45})` : `rgba(245, 250, 255, ${f.a})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (activeCanvasFx === "constellation") {
        const linkDist = 135;
        const mouseDist = 165;
        const rgb = isLight ? "35, 55, 90" : "220, 232, 255";

        for (let i = 0; i < fxItems.length; i += 1) {
          const p = fxItems[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > fxWidth) p.vx *= -1;
          if (p.y < 0 || p.y > fxHeight) p.vy *= -1;

          for (let j = i + 1; j < fxItems.length; j += 1) {
            const q = fxItems[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const d = Math.hypot(dx, dy);
            if (d < linkDist) {
              const alpha = (1 - d / linkDist) * (isLight ? 0.18 : 0.22);
              ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }

          if (pointer.active) {
            const md = Math.hypot(p.x - pointer.x, p.y - pointer.y);
            if (md < mouseDist) {
              const alpha = (1 - md / mouseDist) * (isLight ? 0.28 : 0.34);
              ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
              ctx.lineWidth = 0.9;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = `rgba(${rgb}, ${isLight ? 0.42 : 0.52})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      fxRaf = reducedMotionQuery.matches ? null : requestAnimationFrame(tick);
    }

    if (!fxRaf) tick();
  }

  function applyFx(force = false) {
    const reduced = reducedMotionQuery.matches;
    if (!force && prefs.fx === currentAppliedFx && reduced === currentReducedMotion) return;
    currentAppliedFx = prefs.fx;
    currentReducedMotion = reduced;

    stopCanvasFx();
    auroraLayer.classList.add("hidden");
    grainLayer.classList.add("hidden");

    if (CANVAS_FX.has(prefs.fx)) {
      startCanvasFx(prefs.fx);
    } else if (prefs.fx === "aurora") {
      auroraLayer.classList.remove("hidden");
    } else if (prefs.fx === "grain") {
      grainLayer.classList.remove("hidden");
    }

    document.querySelectorAll(".fx-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.fx === prefs.fx);
    });
  }

  reducedMotionQuery.addEventListener("change", () => applyFx(true));

  function hasActiveWallpaper() {
    const presetPath = prefs.bgPreset && BUILTIN_WALLPAPERS[prefs.bgPreset];
    return Boolean(presetPath || localStorage.getItem(KEYS.wallpaper));
  }

  function applyWallpaperDim() {
    wallpaperDim.style.opacity = hasActiveWallpaper() ? String(prefs.bgDim / 100) : "0";
  }

  function applyWallpaper() {
    const presetPath = prefs.bgPreset && BUILTIN_WALLPAPERS[prefs.bgPreset];
    const customImg = localStorage.getItem(KEYS.wallpaper);
    const activeSrc = presetPath || customImg;

    if (activeSrc) {
      wallpaperLayer.style.backgroundImage = `url("${activeSrc}")`;
      wallpaperLayer.classList.add("active");
      document.documentElement.setAttribute("data-wallpaper", "true");
    } else {
      wallpaperLayer.style.backgroundImage = "";
      wallpaperLayer.classList.remove("active");
      document.documentElement.removeAttribute("data-wallpaper");
    }

    applyWallpaperDim();

    document.querySelectorAll(".wp-preset").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === prefs.bgPreset);
    });
  }

  function applyThemeAndCols() {
    const mode = LIGHT_THEMES.has(prefs.theme) ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", prefs.theme);
    document.documentElement.setAttribute("data-mode", mode);
    document.documentElement.setAttribute("data-cols", String(prefs.shortcutCols));
    if (bgDimLabel) {
      bgDimLabel.textContent = mode === "light" ? "Suavizado del fondo" : "Oscuridad del fondo";
    }

    document.querySelectorAll(".swatch").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === prefs.theme);
    });

    document.querySelectorAll(".col-btn").forEach((btn) => {
      const isSelected = Number(btn.dataset.cols) === Number(prefs.shortcutCols);
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });
  }

  function applyMantra() {
    const cleanMantra = (prefs.mantra || "").trim();
    mantraText.textContent = cleanMantra;
    mantraText.classList.toggle("hidden", !cleanMantra);
  }

  function applyWidgetsVisibility() {
    widgetClock.classList.toggle("hidden", !prefs.showClock);
    searchForm.classList.toggle("hidden", !prefs.showSearch);
    widgetShortcuts.classList.toggle("hidden", !prefs.showShortcuts);
    notesBtn.classList.toggle("hidden", !prefs.showNotes);
    applyMantra();
    dayProgressWrap.classList.toggle("hidden", !prefs.showDayProgress);
  }

  function applyPrefs() {
    applyThemeAndCols();
    applyWidgetsVisibility();
    applyWallpaper();
    applyFx();
    updateClock();
    updateWeatherUI();
  }

  // --- 1. Reloj, saludo, fecha y progreso del día ---
  const clockEl = document.getElementById("clock");
  const greetingEl = document.getElementById("greeting");
  const dateEl = document.getElementById("date-text");

  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const hh = String(hours).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");

    clockEl.textContent = prefs.showSeconds ? `${hh}:${mm}:${ss}` : `${hh}:${mm}`;
    clockEl.setAttribute("datetime", now.toISOString());

    let baseGreeting = "Buenas noches";
    if (hours >= 6 && hours < 12) baseGreeting = "Buenos días";
    else if (hours >= 12 && hours < 20) baseGreeting = "Buenas tardes";

    const cleanName = (prefs.name || "").trim();
    greetingEl.textContent = cleanName ? `${baseGreeting}, ${cleanName}` : baseGreeting;

    const formatted = new Intl.DateTimeFormat("es-AR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(now);
    dateEl.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);

    const dayPct = Math.round(((hours * 60 + now.getMinutes()) / 1440) * 100);
    dayProgressFill.style.width = `${dayPct}%`;
    dayProgressLabel.textContent = `${dayPct}% del día`;
  }

  setInterval(updateClock, 1000);

  // --- 2. Clima minimalista (Open-Meteo, cache 30 min) ---
  const weatherIconEl = document.getElementById("weather-icon");
  const weatherTempEl = document.getElementById("weather-temp");
  const weatherCityEl = document.getElementById("weather-city");

  function weatherEmoji(code) {
    if (code === 0) return "☀";
    if (code <= 3) return "⛅";
    if (code <= 48) return "☁";
    if (code <= 67) return "🌧";
    if (code <= 77) return "❄";
    if (code <= 82) return "🌦";
    return "⛈";
  }

  let weatherStatusTimer = null;
  function showStatus(el, msg, isError = false, autoClearMs = 0) {
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle("error", isError);
    el.classList.toggle("hidden", !msg);
    if (el === weatherStatus && weatherStatusTimer) {
      clearTimeout(weatherStatusTimer);
      weatherStatusTimer = null;
    }
    if (msg && autoClearMs > 0) {
      const t = setTimeout(() => {
        el.classList.add("hidden");
        el.textContent = "";
      }, autoClearMs);
      if (el === weatherStatus) weatherStatusTimer = t;
    }
  }

  async function fetchWeather(city, force = false) {
    const cleanCity = (city || "").trim();
    if (!cleanCity || !prefs.showWeather) {
      widgetWeather.classList.add("hidden");
      return;
    }

    const cached = loadJSON(KEYS.weatherCache, null);
    const THIRTY_MIN = 30 * 60 * 1000;
    if (
      !force &&
      cached &&
      cached.query.toLowerCase() === cleanCity.toLowerCase() &&
      Date.now() - cached.ts < THIRTY_MIN
    ) {
      renderWeather(cached);
      return;
    }

    if (force) showStatus(weatherStatus, "Buscando…");

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1&language=es&format=json`
      );
      if (!geoRes.ok) throw new Error("geo_http");
      const geoData = await geoRes.json();
      const place = geoData.results && geoData.results[0];
      if (!place) {
        if (force) showStatus(weatherStatus, "No se encontró esa ciudad.", true, 4000);
        return;
      }

      const wRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code&timezone=auto`
      );
      if (!wRes.ok) throw new Error("weather_http");
      const wData = await wRes.json();
      if (!wData.current) {
        if (force) showStatus(weatherStatus, "No se pudo obtener el clima.", true, 4000);
        return;
      }

      if (force && prefs.city !== cleanCity) {
        prefs.city = cleanCity;
        saveJSON(KEYS.prefs, prefs);
      }

      const payload = {
        query: cleanCity,
        city: place.name,
        temp: Math.round(wData.current.temperature_2m),
        code: wData.current.weather_code,
        ts: Date.now(),
      };
      saveJSON(KEYS.weatherCache, payload);
      renderWeather(payload);
      if (force) showStatus(weatherStatus, "Clima actualizado", false, 2500);
    } catch {
      if (cached) renderWeather(cached);
      if (force) showStatus(weatherStatus, "Sin conexión para actualizar el clima.", true, 4000);
    }
  }

  function renderWeather(data) {
    if (!prefs.showWeather) {
      widgetWeather.classList.add("hidden");
      return;
    }
    weatherIconEl.textContent = weatherEmoji(data.code);
    weatherTempEl.textContent = `${data.temp}°`;
    weatherCityEl.textContent = data.city;
    widgetWeather.classList.remove("hidden");
  }

  function updateWeatherUI(force = false) {
    if (!prefs.showWeather) {
      widgetWeather.classList.add("hidden");
      return;
    }
    fetchWeather(prefs.city, force);
  }

  // --- 3. Buscador ---
  const searchInput = document.getElementById("search-input");
  const engineBtns = Array.from(document.querySelectorAll(".engine-btn"));

  let currentEngine = localStorage.getItem(KEYS.engine) || "google";
  if (!ENGINES[currentEngine]) currentEngine = "google";

  function renderEngines() {
    engineBtns.forEach((btn) => {
      const isActive = btn.dataset.engine === currentEngine;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", String(isActive));
    });
  }
  renderEngines();

  engineBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentEngine = btn.dataset.engine;
      localStorage.setItem(KEYS.engine, currentEngine);
      renderEngines();
      searchInput.focus();
    });
  });

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (!query) return;
    window.location.href = looksLikeUrl(query)
      ? normalizeUrl(query)
      : ENGINES[currentEngine](query);
  });

  document.addEventListener("keydown", (e) => {
    const active = document.activeElement;
    const isEditing =
      active &&
      (["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName) || active.isContentEditable);
    const drawerOpen =
      settingsDrawer.classList.contains("open") || notesDrawer.classList.contains("open");

    if (
      e.key === "/" &&
      prefs.showSearch &&
      !isEditing &&
      !shortcutDialog.open &&
      !drawerOpen
    ) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === "Escape" && !shortcutDialog.open && drawerOpen) {
      closeDrawer();
    }
  });

  // --- 4. Accesos directos (íconos originales offline + editar + grupos + drag & drop) ---
  const groupTabsEl = document.getElementById("group-tabs");
  const shortcutsGrid = document.getElementById("shortcuts-grid");
  const addShortcutBtn = document.getElementById("add-shortcut-btn");
  const shortcutDialog = document.getElementById("shortcut-dialog");
  const shortcutDialogTitle = document.getElementById("shortcut-dialog-title");
  const shortcutForm = document.getElementById("shortcut-form");
  const scNameInput = document.getElementById("sc-name");
  const scUrlInput = document.getElementById("sc-url");
  const scGroupSelect = document.getElementById("sc-group");
  const scNewGroupInput = document.getElementById("sc-new-group");
  const scCancelBtn = document.getElementById("sc-cancel");

  let customGroups = loadJSON(KEYS.groups, DEFAULT_GROUPS);
  let shortcuts = loadJSON(KEYS.shortcuts, DEFAULT_SHORTCUTS);
  let activeGroup = localStorage.getItem(KEYS.activeGroup) || "Todos";
  let editingId = null;
  let draggedId = null;

  function getAllGroups() {
    const set = new Set([...customGroups]);
    shortcuts.forEach((s) => { if (s.group) set.add(s.group); });
    return ["Todos", ...Array.from(set)];
  }

  function populateGroupSelect(selected) {
    scGroupSelect.innerHTML = "";
    const parsedGroups = getAllGroups().filter((g) => g !== "Todos");
    const groups = parsedGroups.length ? parsedGroups : ["Diario"];
    groups.forEach((g) => {
      const opt = document.createElement("option");
      opt.value = g;
      opt.textContent = g;
      scGroupSelect.appendChild(opt);
    });
    if (selected && groups.includes(selected)) scGroupSelect.value = selected;
  }

  function renderGroupTabs() {
    const groups = getAllGroups();
    if (!groups.includes(activeGroup)) activeGroup = "Todos";
    groupTabsEl.innerHTML = "";
    groups.forEach((g) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = g === activeGroup;
      btn.className = `group-tab${isSelected ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isSelected));
      btn.textContent = g;
      btn.addEventListener("click", () => {
        activeGroup = g;
        localStorage.setItem(KEYS.activeGroup, activeGroup);
        renderGroupTabs();
        renderShortcuts();
      });
      groupTabsEl.appendChild(btn);
    });
  }

  function openShortcutModal(item = null) {
    editingId = item ? item.id : null;
    shortcutDialogTitle.textContent = item ? "Editar acceso" : "Nuevo acceso";
    scNameInput.value = item ? item.name : "";
    scUrlInput.value = item ? item.url : "";
    scUrlInput.setCustomValidity("");
    scNewGroupInput.value = "";
    populateGroupSelect(item ? item.group : (activeGroup === "Todos" ? "Diario" : activeGroup));
    shortcutDialog.showModal();
    scNameInput.focus();
  }

  function renderShortcuts() {
    shortcutsGrid.innerHTML = "";
    const visible = activeGroup === "Todos"
      ? shortcuts
      : shortcuts.filter((s) => (s.group || "Diario") === activeGroup);

    if (visible.length === 0) {
      const empty = document.createElement("li");
      empty.className = "shortcuts-empty";
      const msg = document.createElement("span");
      msg.textContent = "No hay accesos en este grupo.";
      empty.appendChild(msg);

      if (activeGroup !== "Todos") {
        const removeGroupBtn = document.createElement("button");
        removeGroupBtn.type = "button";
        removeGroupBtn.className = "secondary-btn";
        removeGroupBtn.textContent = "Eliminar grupo";
        removeGroupBtn.addEventListener("click", () => {
          customGroups = customGroups.filter((g) => g !== activeGroup);
          saveJSON(KEYS.groups, customGroups);
          activeGroup = "Todos";
          localStorage.setItem(KEYS.activeGroup, activeGroup);
          renderGroupTabs();
          renderShortcuts();
        });
        empty.appendChild(removeGroupBtn);
      }

      shortcutsGrid.appendChild(empty);
      return;
    }

    visible.forEach((item) => {
      const li = document.createElement("li");
      li.className = "shortcut-item";
      li.draggable = true;
      li.dataset.id = item.id;

      li.addEventListener("dragstart", () => {
        draggedId = item.id;
        li.classList.add("dragging");
      });
      li.addEventListener("dragend", () => {
        draggedId = null;
        li.classList.remove("dragging");
        document.querySelectorAll(".drag-over").forEach((el) => el.classList.remove("drag-over"));
      });
      li.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (draggedId && draggedId !== item.id) li.classList.add("drag-over");
      });
      li.addEventListener("dragleave", () => li.classList.remove("drag-over"));
      li.addEventListener("drop", (e) => {
        e.preventDefault();
        li.classList.remove("drag-over");
        if (!draggedId || draggedId === item.id) return;
        const fromIdx = shortcuts.findIndex((s) => s.id === draggedId);
        const toIdx = shortcuts.findIndex((s) => s.id === item.id);
        if (fromIdx === -1 || toIdx === -1) return;
        const [moved] = shortcuts.splice(fromIdx, 1);
        shortcuts.splice(toIdx, 0, moved);
        saveJSON(KEYS.shortcuts, shortcuts);
        renderShortcuts();
      });

      const a = document.createElement("a");
      a.className = "shortcut-link";
      a.href = item.url;

      const badge = document.createElement("span");
      badge.className = "shortcut-badge";
      const iconSvg = getSiteIconSvg(item.url);
      if (iconSvg) {
        badge.innerHTML = iconSvg;
      } else {
        badge.classList.add("monogram");
        const [bg, fg] = getMonogramColors(item.url || item.name);
        badge.style.setProperty("--mono-bg", bg);
        badge.style.setProperty("--mono-fg", fg);
        badge.textContent = (item.name || "?").trim().charAt(0).toUpperCase();
      }

      const label = document.createElement("span");
      label.className = "shortcut-name";
      label.textContent = item.name;

      a.append(badge, label);

      const actions = document.createElement("div");
      actions.className = "shortcut-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "shortcut-edit";
      editBtn.title = `Editar ${item.name}`;
      editBtn.setAttribute("aria-label", `Editar ${item.name}`);
      editBtn.textContent = "✎";
      editBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openShortcutModal(item);
      });

      const del = document.createElement("button");
      del.type = "button";
      del.className = "shortcut-delete";
      del.title = `Quitar ${item.name}`;
      del.setAttribute("aria-label", `Quitar ${item.name}`);
      del.textContent = "×";
      del.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        shortcuts = shortcuts.filter((s) => s.id !== item.id);
        saveJSON(KEYS.shortcuts, shortcuts);
        renderGroupTabs();
        renderShortcuts();
      });

      actions.append(editBtn, del);
      li.append(a, actions);
      shortcutsGrid.appendChild(li);
    });
  }

  renderGroupTabs();
  renderShortcuts();

  addShortcutBtn.addEventListener("click", () => openShortcutModal(null));
  scCancelBtn.addEventListener("click", () => shortcutDialog.close());

  scUrlInput.addEventListener("input", () => scUrlInput.setCustomValidity(""));

  shortcutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = scNameInput.value.trim();
    const rawUrl = scUrlInput.value.trim();
    if (!rawUrl || /\s/.test(rawUrl) || /^(javascript|data|vbscript):/i.test(rawUrl)) {
      scUrlInput.setCustomValidity("Ingresá una URL válida sin espacios.");
      scUrlInput.reportValidity();
      return;
    }
    const url = normalizeUrl(rawUrl);
    try {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("proto");
    } catch {
      scUrlInput.setCustomValidity("Ingresá una URL válida sin espacios.");
      scUrlInput.reportValidity();
      return;
    }

    const newGroup = scNewGroupInput.value.trim();
    const group = newGroup || scGroupSelect.value || "Diario";
    if (!name || !url) return;

    if (newGroup && !customGroups.includes(newGroup)) {
      customGroups.push(newGroup);
      saveJSON(KEYS.groups, customGroups);
    }

    if (editingId) {
      const idx = shortcuts.findIndex((s) => s.id === editingId);
      if (idx !== -1) shortcuts[idx] = { ...shortcuts[idx], name, url, group };
    } else {
      shortcuts.push({ id: `s_${Date.now()}`, name, url, group });
    }

    saveJSON(KEYS.shortcuts, shortcuts);
    renderGroupTabs();
    renderShortcuts();
    shortcutDialog.close();
  });

  // --- 5. Pendientes ---
  const taskForm = document.getElementById("task-form");
  const taskInput = document.getElementById("task-input");
  const tasksList = document.getElementById("tasks-list");
  const tasksCount = document.getElementById("tasks-count");

  let tasks = loadJSON(KEYS.tasks, []);

  function renderTasks() {
    tasksList.innerHTML = "";
    const pending = tasks.filter((t) => !t.done).length;
    tasksCount.textContent = pending ? String(pending) : "";
    notesBadge.textContent = String(pending);
    notesBadge.classList.toggle("hidden", pending === 0);

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = `task-item${task.done ? " done" : ""}`;

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = task.done;
      cb.setAttribute("aria-label", `Marcar pendiente: ${task.text}`);
      cb.addEventListener("change", () => {
        task.done = cb.checked;
        saveJSON(KEYS.tasks, tasks);
        renderTasks();
      });

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      const del = document.createElement("button");
      del.type = "button";
      del.className = "task-del";
      del.setAttribute("aria-label", `Eliminar pendiente: ${task.text}`);
      del.textContent = "×";
      del.addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        saveJSON(KEYS.tasks, tasks);
        renderTasks();
      });

      li.append(cb, span, del);
      tasksList.appendChild(li);
    });
  }

  renderTasks();

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.unshift({ id: `t_${Date.now()}`, text, done: false });
    saveJSON(KEYS.tasks, tasks);
    taskInput.value = "";
    renderTasks();
  });

  // --- 6. Notas ---
  const scratchpad = document.getElementById("scratchpad");
  scratchpad.value = localStorage.getItem(KEYS.notes) || "";

  let saveTimer = null;
  let pendingNotesFlush = false;
  scratchpad.addEventListener("input", () => {
    pendingNotesFlush = true;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      pendingNotesFlush = false;
      localStorage.setItem(KEYS.notes, scratchpad.value);
    }, 250);
  });

  let prefsSaveTimer = null;
  let pendingPrefsFlush = false;
  function debouncedSavePrefs() {
    pendingPrefsFlush = true;
    clearTimeout(prefsSaveTimer);
    prefsSaveTimer = setTimeout(() => {
      pendingPrefsFlush = false;
      saveJSON(KEYS.prefs, prefs);
    }, 250);
  }

  function flushPendingSaves() {
    if (pendingNotesFlush) {
      clearTimeout(saveTimer);
      pendingNotesFlush = false;
      localStorage.setItem(KEYS.notes, scratchpad.value);
    }
    if (pendingPrefsFlush) {
      clearTimeout(prefsSaveTimer);
      pendingPrefsFlush = false;
      saveJSON(KEYS.prefs, prefs);
    }
  }

  scratchpad.addEventListener("blur", flushPendingSaves);
  window.addEventListener("pagehide", flushPendingSaves);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flushPendingSaves();
  });

  // --- 7. Drawers (Notas y Personalización) ---
  const settingsBtn = document.getElementById("settings-btn");
  const settingsDrawer = document.getElementById("settings-drawer");
  const notesDrawer = document.getElementById("notes-drawer");
  const notesDrawerClose = document.getElementById("notes-drawer-close");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");

  const bgFileInput = document.getElementById("bg-file-input");
  const uploadBgBtn = document.getElementById("upload-bg-btn");
  const clearBgBtn = document.getElementById("clear-bg-btn");
  const bgDimRange = document.getElementById("bg-dim-range");
  const userNameInput = document.getElementById("user-name-input");
  const mantraInput = document.getElementById("mantra-input");
  const weatherCityInput = document.getElementById("weather-city-input");
  const weatherSaveBtn = document.getElementById("weather-save-btn");

  const optClock = document.getElementById("opt-clock");
  const optSeconds = document.getElementById("opt-seconds");
  const optDayProgress = document.getElementById("opt-dayprogress");
  const optWeather = document.getElementById("opt-weather");
  const optSearch = document.getElementById("opt-search");
  const optShortcuts = document.getElementById("opt-shortcuts");
  const optNotes = document.getElementById("opt-notes");

  let lastFocusedBeforeDrawer = null;
  let thumbsHydrated = false;

  function hydrateWallpaperThumbs() {
    if (thumbsHydrated) return;
    thumbsHydrated = true;
    document.querySelectorAll(".wp-preset[data-thumb]").forEach((btn) => {
      btn.style.backgroundImage = `url("${btn.dataset.thumb}")`;
    });
  }

  function closeDrawer(restoreFocus = true) {
    flushPendingSaves();
    settingsDrawer.classList.remove("open");
    settingsDrawer.setAttribute("aria-hidden", "true");
    settingsDrawer.inert = true;
    notesDrawer.classList.remove("open");
    notesDrawer.setAttribute("aria-hidden", "true");
    notesDrawer.inert = true;
    drawerBackdrop.hidden = true;
    if (restoreFocus && lastFocusedBeforeDrawer && typeof lastFocusedBeforeDrawer.focus === "function") {
      lastFocusedBeforeDrawer.focus();
      lastFocusedBeforeDrawer = null;
    }
  }

  function openDrawer(drawerEl) {
    const prevFocus = document.activeElement;
    closeDrawer(false);
    lastFocusedBeforeDrawer = prevFocus;
    if (drawerEl === settingsDrawer) hydrateWallpaperThumbs();
    drawerEl.inert = false;
    drawerEl.classList.add("open");
    drawerEl.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
  }

  settingsBtn.addEventListener("click", () => {
    openDrawer(settingsDrawer);
    drawerClose.focus();
  });
  notesBtn.addEventListener("click", () => {
    openDrawer(notesDrawer);
    taskInput.focus();
  });
  drawerClose.addEventListener("click", () => closeDrawer(true));
  notesDrawerClose.addEventListener("click", () => closeDrawer(true));
  drawerBackdrop.addEventListener("click", () => closeDrawer(true));

  function syncPrefsControls() {
    bgDimRange.value = String(prefs.bgDim);
    userNameInput.value = prefs.name;
    mantraInput.value = prefs.mantra;
    weatherCityInput.value = prefs.city;
    optClock.checked = prefs.showClock;
    optSeconds.checked = prefs.showSeconds;
    optDayProgress.checked = prefs.showDayProgress;
    optWeather.checked = prefs.showWeather;
    optSearch.checked = prefs.showSearch;
    optShortcuts.checked = prefs.showShortcuts;
    optNotes.checked = prefs.showNotes;
  }
  syncPrefsControls();

  document.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefs.theme = btn.dataset.theme;
      saveJSON(KEYS.prefs, prefs);
      applyThemeAndCols();
    });
  });

  document.querySelectorAll(".wp-preset").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefs.bgPreset = btn.dataset.preset;
      saveJSON(KEYS.prefs, prefs);
      applyWallpaper();
    });
  });

  document.querySelectorAll(".fx-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefs.fx = btn.dataset.fx;
      saveJSON(KEYS.prefs, prefs);
      applyFx();
    });
  });

  document.querySelectorAll(".col-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefs.shortcutCols = Number(btn.dataset.cols);
      saveJSON(KEYS.prefs, prefs);
      applyThemeAndCols();
    });
  });

  bgDimRange.addEventListener("input", () => {
    prefs.bgDim = Number(bgDimRange.value);
    applyWallpaperDim();
    debouncedSavePrefs();
  });

  userNameInput.addEventListener("input", () => {
    prefs.name = userNameInput.value;
    updateClock();
    debouncedSavePrefs();
  });

  mantraInput.addEventListener("input", () => {
    prefs.mantra = mantraInput.value;
    applyMantra();
    debouncedSavePrefs();
  });

  function saveWeatherCity() {
    const city = weatherCityInput.value.trim() || "Buenos Aires";
    weatherCityInput.value = city;
    fetchWeather(city, true);
  }

  weatherSaveBtn.addEventListener("click", saveWeatherCity);
  weatherCityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveWeatherCity();
    }
  });

  optClock.addEventListener("change", () => {
    prefs.showClock = optClock.checked;
    saveJSON(KEYS.prefs, prefs);
    applyWidgetsVisibility();
  });
  optSeconds.addEventListener("change", () => {
    prefs.showSeconds = optSeconds.checked;
    saveJSON(KEYS.prefs, prefs);
    updateClock();
  });
  optDayProgress.addEventListener("change", () => {
    prefs.showDayProgress = optDayProgress.checked;
    saveJSON(KEYS.prefs, prefs);
    applyWidgetsVisibility();
  });
  optWeather.addEventListener("change", () => {
    prefs.showWeather = optWeather.checked;
    saveJSON(KEYS.prefs, prefs);
    updateWeatherUI();
  });
  optSearch.addEventListener("change", () => {
    prefs.showSearch = optSearch.checked;
    saveJSON(KEYS.prefs, prefs);
    applyWidgetsVisibility();
  });
  optShortcuts.addEventListener("change", () => {
    prefs.showShortcuts = optShortcuts.checked;
    saveJSON(KEYS.prefs, prefs);
    applyWidgetsVisibility();
  });
  optNotes.addEventListener("change", () => {
    prefs.showNotes = optNotes.checked;
    saveJSON(KEYS.prefs, prefs);
    applyWidgetsVisibility();
  });

  uploadBgBtn.addEventListener("click", () => bgFileInput.click());

  bgFileInput.addEventListener("change", () => {
    const file = bgFileInput.files[0];
    if (!file) return;
    showStatus(bgStatus, "");
    const reader = new FileReader();
    reader.onerror = () => {
      showStatus(bgStatus, "No se pudo leer el archivo seleccionado.", true, 4000);
    };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        showStatus(bgStatus, "La imagen no es compatible o está dañada.", true, 4000);
      };
      img.onload = () => {
        const maxW = 1920;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        let saved = false;
        for (const q of [0.84, 0.65, 0.45]) {
          try {
            localStorage.setItem(KEYS.wallpaper, canvas.toDataURL("image/jpeg", q));
            saved = true;
            break;
          } catch {
            // Reintenta con mayor compresión si supera la cuota de localStorage.
          }
        }
        if (!saved) {
          showStatus(bgStatus, "La imagen supera el espacio disponible en el navegador.", true, 4500);
          return;
        }
        prefs.bgPreset = "";
        saveJSON(KEYS.prefs, prefs);
        applyWallpaper();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    bgFileInput.value = "";
  });

  clearBgBtn.addEventListener("click", () => {
    prefs.bgPreset = "";
    localStorage.removeItem(KEYS.wallpaper);
    saveJSON(KEYS.prefs, prefs);
    applyWallpaper();
  });

  window.addEventListener("storage", (e) => {
    if (e.key === KEYS.prefs) {
      prefs = { ...DEFAULT_PREFS, ...loadJSON(KEYS.prefs, {}) };
      if (![4, 5, 6].includes(Number(prefs.shortcutCols))) prefs.shortcutCols = 4;
      syncPrefsControls();
      applyPrefs();
    } else if (e.key === KEYS.engine) {
      currentEngine = localStorage.getItem(KEYS.engine) || "google";
      if (!ENGINES[currentEngine]) currentEngine = "google";
      renderEngines();
    } else if (e.key === KEYS.groups || e.key === KEYS.shortcuts || e.key === KEYS.activeGroup) {
      customGroups = loadJSON(KEYS.groups, DEFAULT_GROUPS);
      shortcuts = loadJSON(KEYS.shortcuts, DEFAULT_SHORTCUTS);
      activeGroup = localStorage.getItem(KEYS.activeGroup) || "Todos";
      renderGroupTabs();
      renderShortcuts();
    } else if (e.key === KEYS.tasks) {
      tasks = loadJSON(KEYS.tasks, []);
      renderTasks();
    } else if (e.key === KEYS.notes && document.activeElement !== scratchpad) {
      scratchpad.value = localStorage.getItem(KEYS.notes) || "";
    } else if (e.key === KEYS.wallpaper) {
      applyWallpaper();
    } else if (e.key === KEYS.weatherCache) {
      updateWeatherUI();
    }
  });

  applyPrefs();
})();
