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

  const DEFAULT_PREFS = {
    theme: "obsidiana",
    fx: "none",
    name: "",
    mantra: "",
    city: "Buenos Aires",
    bgDim: 48,
    showClock: true,
    showSeconds: false,
    showDayProgress: true,
    showWeather: true,
    showSearch: true,
    showShortcuts: true,
    showNotes: true,
  };

  const DEFAULT_GROUPS = ["Diario", "Redes", "IA y Dev"];

  // Íconos vectoriales minimalistas 100% offline (por dominio)
  const SITE_ICONS = {
    "google.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.2A9 9 0 1 1 18.4 5.8"/><path d="M21 12h-8"/></svg>',
    "whatsapp.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-1.1 1.8.8-.4 1.6c-.8.4-2.5.1-4.6-1.7-2-1.8-2.6-3.7-2.2-4.5l1.6-.4.8 1.8Z"/></svg>',
    "mercadolibre": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 11H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    "linkedin.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M12 13a2.5 2.5 0 0 1 5 0v3"/></svg>',
    "youtube.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="4"/><polygon points="10 9.2 15.5 12 10 14.8" fill="currentColor" stroke="none"/></svg>',
    "spotify.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M7.5 10c3-1 6.5-.8 9.2.6"/><path d="M8.3 13c2.4-.7 5.2-.5 7.4.5"/><path d="M9.2 15.8c1.8-.4 3.8-.3 5.4.4"/></svg>',
    "instagram.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none"/></svg>',
    "facebook.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V11H5.5v3.5H8V21h3.5v-6.5h3l.7-3.5h-3.7V7.8c0-.8.5-1.3 1.4-1.3H15V3Z"/></svg>',
    "x.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4.5 4.5 19.5 19.5"/><path d="M19.5 4.5 4.5 19.5"/></svg>',
    "twitch.tv": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h16v11l-4 4h-4l-3 3v-3H4V3Z"/><path d="M11 8v4"/><path d="M15 8v4"/></svg>',
    "kick.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v16"/><path d="M17 4 9 12l8 8"/></svg>',
    "chatgpt.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v5.5"/><path d="M12 15.5V21"/><path d="m4.2 7.5 4.8 2.8"/><path d="m15 13.7 4.8 2.8"/><path d="m19.8 7.5-4.8 2.8"/><path d="m9 13.7-4.8 2.8"/></svg>',
    "gemini.google.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 2.5C13.2 8.2 15.8 10.8 21.5 12c-5.7 1.2-8.3 3.8-9.5 9.5-1.2-5.7-3.8-8.3-9.5-9.5 5.7-1.2 8.3-3.8 9.5-9.5Z"/></svg>',
    "github.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    "steampowered.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="10" rx="5"/><path d="M8 10v4"/><path d="M6 12h4"/><circle cx="15.5" cy="11" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13" r="0.8" fill="currentColor"/></svg>',
    "discord.com": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 7.5a11 11 0 0 1 9 0l1.8 1.5c.8 2.8.8 5.5 0 8.2-1.8 1.2-3.5 1.6-5.3 1.8l-1-1.5-1 1.5c-1.8-.2-3.5-.6-5.3-1.8-.8-2.7-.8-5.4 0-8.2l1.8-1.5Z"/><circle cx="9.5" cy="13" r="1" fill="currentColor"/><circle cx="14.5" cy="13" r="1" fill="currentColor"/></svg>',
  };

  function getSiteIconSvg(url) {
    const lower = (url || "").toLowerCase();
    for (const key of Object.keys(SITE_ICONS)) {
      if (lower.includes(key)) return SITE_ICONS[key];
    }
    return null;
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
    localStorage.setItem(key, JSON.stringify(value));
  }

  function normalizeUrl(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function looksLikeUrl(input) {
    return /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(input.trim()) && !input.includes(" ");
  }

  // --- Preferencias ---
  let prefs = { ...DEFAULT_PREFS, ...loadJSON(KEYS.prefs, {}) };

  const wallpaperLayer = document.getElementById("wallpaper-layer");
  const wallpaperDim = document.getElementById("wallpaper-dim");
  const starsCanvas = document.getElementById("stars-canvas");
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

  // --- Efecto de estrellas (liviano en canvas) ---
  let starsRaf = null;
  let stars = [];

  function stopStars() {
    if (starsRaf) {
      cancelAnimationFrame(starsRaf);
      starsRaf = null;
    }
    starsCanvas.classList.add("hidden");
  }

  function startStars() {
    starsCanvas.classList.remove("hidden");
    const ctx = starsCanvas.getContext("2d");

    function resize() {
      starsCanvas.width = window.innerWidth;
      starsCanvas.height = window.innerHeight;
      const count = Math.min(85, Math.floor((window.innerWidth * window.innerHeight) / 22000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * starsCanvas.width,
        y: Math.random() * starsCanvas.height,
        r: Math.random() * 1.3 + 0.4,
        vy: Math.random() * 0.14 + 0.04,
        a: Math.random() * 0.55 + 0.2,
      }));
    }

    resize();
    window.onresize = resize;

    function tick() {
      ctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
      const isLight = prefs.theme === "papel";
      for (const s of stars) {
        s.y -= s.vy;
        if (s.y < -4) {
          s.y = starsCanvas.height + 4;
          s.x = Math.random() * starsCanvas.width;
        }
        ctx.fillStyle = isLight ? `rgba(40,35,30,${s.a * 0.45})` : `rgba(255,255,255,${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      starsRaf = requestAnimationFrame(tick);
    }

    if (!starsRaf) tick();
  }

  function applyFx() {
    stopStars();
    grainLayer.classList.add("hidden");
    if (prefs.fx === "stars") startStars();
    else if (prefs.fx === "grain") grainLayer.classList.remove("hidden");

    document.querySelectorAll(".fx-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.fx === prefs.fx);
    });
  }

  function applyWallpaper() {
    const img = localStorage.getItem(KEYS.wallpaper);
    if (img) {
      wallpaperLayer.style.backgroundImage = `url("${img}")`;
      wallpaperLayer.classList.add("active");
      wallpaperDim.style.opacity = String(prefs.bgDim / 100);
    } else {
      wallpaperLayer.style.backgroundImage = "";
      wallpaperLayer.classList.remove("active");
      wallpaperDim.style.opacity = "0";
    }
  }

  function applyPrefs() {
    document.documentElement.setAttribute("data-theme", prefs.theme);
    widgetClock.classList.toggle("hidden", !prefs.showClock);
    searchForm.classList.toggle("hidden", !prefs.showSearch);
    widgetShortcuts.classList.toggle("hidden", !prefs.showShortcuts);
    notesBtn.classList.toggle("hidden", !prefs.showNotes);

    const cleanMantra = (prefs.mantra || "").trim();
    mantraText.textContent = cleanMantra;
    mantraText.classList.toggle("hidden", !cleanMantra);
    dayProgressWrap.classList.toggle("hidden", !prefs.showDayProgress);

    document.querySelectorAll(".swatch").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === prefs.theme);
    });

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

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1&language=es&format=json`
      );
      const geoData = await geoRes.json();
      const place = geoData.results && geoData.results[0];
      if (!place) return;

      const wRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code&timezone=auto`
      );
      const wData = await wRes.json();
      if (!wData.current) return;

      const payload = {
        query: cleanCity,
        city: place.name,
        temp: Math.round(wData.current.temperature_2m),
        code: wData.current.weather_code,
        ts: Date.now(),
      };
      saveJSON(KEYS.weatherCache, payload);
      renderWeather(payload);
    } catch {
      if (cached) renderWeather(cached);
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
      btn.classList.toggle("active", btn.dataset.engine === currentEngine);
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
    if (
      e.key === "/" &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === "Escape") closeDrawer();
  });

  // --- 4. Accesos directos (íconos SVG offline + editar + grupos personalizados + drag & drop) ---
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
    const groups = getAllGroups().filter((g) => g !== "Todos");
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
      btn.className = `group-tab${g === activeGroup ? " active" : ""}`;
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

  shortcutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = scNameInput.value.trim();
    const url = normalizeUrl(scUrlInput.value);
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
  scratchpad.addEventListener("input", () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      localStorage.setItem(KEYS.notes, scratchpad.value);
    }, 250);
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

  function closeDrawer() {
    settingsDrawer.classList.remove("open");
    settingsDrawer.setAttribute("aria-hidden", "true");
    notesDrawer.classList.remove("open");
    notesDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.hidden = true;
  }

  function openDrawer(drawerEl) {
    closeDrawer();
    drawerEl.classList.add("open");
    drawerEl.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
  }

  settingsBtn.addEventListener("click", () => openDrawer(settingsDrawer));
  notesBtn.addEventListener("click", () => {
    openDrawer(notesDrawer);
    taskInput.focus();
  });
  drawerClose.addEventListener("click", closeDrawer);
  notesDrawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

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

  function saveAndApply() {
    saveJSON(KEYS.prefs, prefs);
    applyPrefs();
  }

  document.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefs.theme = btn.dataset.theme;
      saveAndApply();
    });
  });

  document.querySelectorAll(".fx-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefs.fx = btn.dataset.fx;
      saveAndApply();
    });
  });

  bgDimRange.addEventListener("input", () => {
    prefs.bgDim = Number(bgDimRange.value);
    saveAndApply();
  });

  userNameInput.addEventListener("input", () => {
    prefs.name = userNameInput.value;
    saveAndApply();
  });

  mantraInput.addEventListener("input", () => {
    prefs.mantra = mantraInput.value;
    saveAndApply();
  });

  weatherSaveBtn.addEventListener("click", () => {
    prefs.city = weatherCityInput.value.trim() || "Buenos Aires";
    saveJSON(KEYS.prefs, prefs);
    updateWeatherUI(true);
  });

  optClock.addEventListener("change", () => { prefs.showClock = optClock.checked; saveAndApply(); });
  optSeconds.addEventListener("change", () => { prefs.showSeconds = optSeconds.checked; saveAndApply(); });
  optDayProgress.addEventListener("change", () => { prefs.showDayProgress = optDayProgress.checked; saveAndApply(); });
  optWeather.addEventListener("change", () => { prefs.showWeather = optWeather.checked; saveAndApply(); });
  optSearch.addEventListener("change", () => { prefs.showSearch = optSearch.checked; saveAndApply(); });
  optShortcuts.addEventListener("change", () => { prefs.showShortcuts = optShortcuts.checked; saveAndApply(); });
  optNotes.addEventListener("change", () => { prefs.showNotes = optNotes.checked; saveAndApply(); });

  uploadBgBtn.addEventListener("click", () => bgFileInput.click());

  bgFileInput.addEventListener("change", () => {
    const file = bgFileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1920;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        try {
          localStorage.setItem(KEYS.wallpaper, canvas.toDataURL("image/jpeg", 0.84));
        } catch {
          localStorage.setItem(KEYS.wallpaper, canvas.toDataURL("image/jpeg", 0.65));
        }
        applyWallpaper();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    bgFileInput.value = "";
  });

  clearBgBtn.addEventListener("click", () => {
    localStorage.removeItem(KEYS.wallpaper);
    applyWallpaper();
  });

  applyPrefs();
})();
