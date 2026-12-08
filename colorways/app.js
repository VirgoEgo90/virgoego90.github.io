/* Neon Sankofa Colorways — palette generator (static, no backend) */

(function () {
  "use strict";

  const ROLES = [
    { id: "ground", label: "Ground", hint: "The body of the one-piece — night, the stage." },
    { id: "field", label: "Field", hint: "Side panels, a cloth, a dyed plane." },
    { id: "accent", label: "Accent", hint: "Belt, collar — placed light or a print story." },
    { id: "metal", label: "Metal", hint: "Zipper, buckle, hardware." },
    { id: "trim", label: "Trim", hint: "Pockets, hems, binding." },
  ];

  const THEMES = [
    {
      id: "night-gold",
      name: "Night + Gold",
      desc: "Deep black ground. Gold as placed light, not a pile of metal.",
      chips: ["#0a0a0c", "#16141a", "#d4a017", "#f0e0a8", "#7a5c18"],
      generate: () => {
        const ground = hsl(rand(0, 40) < 20 ? rand(0, 30) : rand(220, 260), rand(2, 12), rand(3, 8));
        const field = hsl(hueShift(hexToHsl(ground).h, rand(-8, 8)), rand(4, 16), rand(10, 18));
        const accent = hsl(rand(36, 46), rand(62, 86), rand(44, 58));
        const metal = hsl(rand(38, 50), rand(40, 70), rand(68, 84));
        const trim = hsl(rand(32, 44), rand(45, 75), rand(28, 40));
        return [ground, field, accent, metal, trim];
      },
    },
    {
      id: "indigo-gold",
      name: "Indigo + Gold",
      desc: "Warmer and textile-forward. Leave room around the gold.",
      chips: ["#0d1630", "#1a2870", "#c9a227", "#ead889", "#3a4a9a"],
      generate: () => {
        const ground = hsl(rand(222, 236), rand(40, 62), rand(6, 12));
        const field = hsl(rand(222, 238), rand(48, 70), rand(18, 32));
        const accent = hsl(rand(36, 46), rand(64, 88), rand(46, 60));
        const metal = hsl(rand(40, 52), rand(35, 60), rand(72, 86));
        const trim = hsl(rand(220, 240), rand(30, 55), rand(40, 58));
        return [ground, field, accent, metal, trim];
      },
    },
    {
      id: "night-chrome",
      name: "Night + Chrome",
      desc: "Colder and more industrial. Sharp tailoring, one cool metal.",
      chips: ["#09090b", "#1a1c22", "#c5c8d0", "#eef0f3", "#6d7380"],
      generate: () => {
        const ground = hsl(rand(220, 250), rand(4, 14), rand(3, 8));
        const field = hsl(rand(210, 230), rand(8, 18), rand(12, 20));
        const accent = hsl(rand(210, 230), rand(4, 14), rand(72, 84));
        const metal = hsl(rand(200, 220), rand(2, 10), rand(86, 94));
        const trim = hsl(rand(210, 230), rand(6, 16), rand(38, 52));
        return [ground, field, accent, metal, trim];
      },
    },
    {
      id: "indigo-night",
      name: "Indigo + Night",
      desc: "No metal required: two deep colors and a clear silhouette.",
      chips: ["#07070a", "#15204a", "#2e4a8f", "#8aa0d8", "#1a2870"],
      generate: () => {
        const ground = hsl(rand(230, 250), rand(8, 20), rand(3, 8));
        const field = hsl(rand(222, 236), rand(44, 68), rand(16, 28));
        const accent = hsl(rand(220, 238), rand(40, 65), rand(36, 52));
        const metal = hsl(rand(220, 235), rand(10, 25), rand(70, 84));
        const trim = hsl(rand(222, 240), rand(30, 55), rand(48, 64));
        return [ground, field, accent, metal, trim];
      },
    },
    {
      id: "night-gold-indigo",
      name: "Night + Gold + Indigo",
      desc: "A black outfit, one indigo field, one gold story. Then stop.",
      chips: ["#08080a", "#1a2870", "#d4a017", "#efe3b8", "#24355c"],
      generate: () => {
        const ground = hsl(rand(0, 30), rand(0, 8), rand(3, 8));
        const field = hsl(rand(222, 236), rand(46, 70), rand(18, 30));
        const accent = hsl(rand(36, 46), rand(64, 86), rand(46, 58));
        const metal = hsl(rand(40, 50), rand(30, 55), rand(74, 88));
        const trim = hsl(rand(220, 235), rand(20, 40), rand(32, 46));
        return [ground, field, accent, metal, trim];
      },
    },
    {
      id: "kente",
      name: "Kente-inspired",
      desc: "Gold, deep green, crimson, and night — color language, not a named cloth.",
      chips: ["#0c0c0e", "#1d4a28", "#c9a227", "#7a1f1a", "#ead889"],
      generate: () => {
        const ground = hsl(rand(0, 30), rand(2, 10), rand(4, 9));
        const field = hsl(rand(130, 155), rand(40, 62), rand(16, 28));
        const accent = hsl(rand(38, 48), rand(64, 88), rand(46, 58));
        const metal = Math.random() < 0.55
          ? hsl(rand(40, 50), rand(40, 65), rand(72, 86))
          : hsl(rand(0, 12), rand(55, 75), rand(28, 40));
        const trim = hsl(rand(0, 12), rand(52, 74), rand(26, 38));
        return [ground, field, accent, metal, trim];
      },
    },
    {
      id: "adire",
      name: "Adire-inspired",
      desc: "Indigo dye depths, a resist cream, and sometimes a rust accent.",
      chips: ["#0c1630", "#1a2870", "#e8d9b8", "#8a4a28", "#3d5aa0"],
      generate: () => {
        const ground = hsl(rand(222, 236), rand(40, 60), rand(8, 14));
        const field = hsl(rand(220, 236), rand(46, 70), rand(22, 36));
        const accent = hsl(rand(38, 48), rand(20, 40), rand(78, 90));
        const metal = Math.random() < 0.6
          ? hsl(rand(20, 32), rand(40, 62), rand(32, 46))
          : hsl(rand(40, 50), rand(25, 45), rand(70, 82));
        const trim = hsl(rand(218, 232), rand(25, 45), rand(50, 68));
        return [ground, field, accent, metal, trim];
      },
    },
  ];

  const NAME_WORDS = {
    "night-gold": [["Night", "Eclipse", "Column", "Quiet", "Cipher"], ["Gold", "Filament", "Light", "Memory", "Hoard"]],
    "indigo-gold": [["Indigo", "Dye", "Field", "Depth"], ["Gold", "Warmth", "Signal", "Loom"]],
    "night-chrome": [["Night", "Voltage", "Grid", "Signal"], ["Chrome", "Edge", "Machine", "Cool"]],
    "indigo-night": [["Indigo", "Depth", "Tide", "Cloth"], ["Night", "Column", "Quiet", "Ground"]],
    "night-gold-indigo": [["Night", "Sentence", "Triad", "Stage"], ["Gold", "Field", "Story"]],
    kente: [["Band", "Loom", "Strip", "Harvest"], ["Gold", "Grove", "Ember"]],
    adire: [["Resist", "Vat", "Tide", "Cloth"], ["Cream", "Rust", "Indigo"]],
  };

  const ICONS = {
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="6" y="11" width="12" height="9" rx="1.6"/><path d="M8.5 11V8.2a3.5 3.5 0 0 1 7 0V11"/></svg>',
    unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="6" y="11" width="12" height="9" rx="1.6"/><path d="M8.5 11V8.2a3.5 3.5 0 0 1 6.4-1.9"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="11" height="13" rx="1.6"/><path d="M5 16V5.8A1.8 1.8 0 0 1 6.8 4H16"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>',
  };

  const state = {
    themeId: "night-gold",
    colors: ["#0a0a0c", "#16141a", "#d4a017", "#f0e0a8", "#7a5c18"],
    locked: [false, false, false, false, false],
    name: "Night Filament 01",
    serial: 1,
  };

  const els = {};

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(n, a, b) {
    return Math.min(b, Math.max(a, n));
  }

  function hueShift(h, d) {
    return (h + d + 360) % 360;
  }

  function hsl(h, s, l) {
    return hslToHex(h, s, l);
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = clamp(s, 0, 100) / 100;
    l = clamp(l, 0, 100) / 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  function hexToHsl(hex) {
    const { r, g, b } = hexToRgb(hex);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4;
      }
      h *= 60;
    }
    return { h, s: s * 100, l: l * 100 };
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex).slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16) / 255,
      g: parseInt(h.slice(2, 4), 16) / 255,
      b: parseInt(h.slice(4, 6), 16) / 255,
    };
  }

  function normalizeHex(value) {
    let v = String(value || "").trim();
    if (v.charAt(0) !== "#") v = "#" + v;
    if (/^#[0-9a-fA-F]{3}$/.test(v)) {
      v = "#" + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
    }
    if (!/^#[0-9a-fA-F]{6}$/.test(v)) return null;
    return v.toLowerCase();
  }

  function shade(hex, lDelta, sDelta) {
    const { h, s, l } = hexToHsl(hex);
    return hslToHex(h, s + (sDelta || 0), l + lDelta);
  }

  function contrastText(hex) {
    const { r, g, b } = hexToRgb(hex);
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return y > 0.55 ? "#16120a" : "#f3ead7";
  }

  function themeById(id) {
    return THEMES.find((t) => t.id === id) || THEMES[0];
  }

  function makeName(themeId, serial) {
    const banks = NAME_WORDS[themeId] || NAME_WORDS["night-gold"];
    const a = banks[0][Math.floor(Math.random() * banks[0].length)];
    const b = banks[1][Math.floor(Math.random() * banks[1].length)];
    const n = String(serial).padStart(2, "0");
    return a === b ? `${a} ${n}` : `${a} ${b} ${n}`;
  }

  function generateColors(themeId, previous, locked) {
    const next = themeById(themeId).generate();
    if (!previous || !locked) return next;
    return next.map((c, i) => (locked[i] ? previous[i] : c));
  }

  /* ---------- render ---------- */

  function renderThemes() {
    els.themeList.innerHTML = THEMES.map((t) => {
      const checked = t.id === state.themeId ? "checked" : "";
      const chips = t.chips
        .map((c) => `<i style="background:${c}"></i>`)
        .join("");
      return `
        <label class="theme-option">
          <input type="radio" name="theme" value="${t.id}" ${checked} />
          <span>
            <span class="theme-name">${t.name}</span>
            <span class="theme-desc">${t.desc}</span>
            <span class="theme-chips" aria-hidden="true">${chips}</span>
          </span>
        </label>`;
    }).join("");
    els.themeCount.textContent = `${THEMES.length} systems`;
  }

  function renderSwatches() {
    els.swatches.innerHTML = ROLES.map((role, i) => {
      const color = state.colors[i];
      const locked = state.locked[i];
      return `
        <li class="swatch" data-index="${i}" data-role="${role.id}">
          <label class="swatch-chip" style="background:${color}" title="Adjust ${role.label}">
            <span class="visually-hidden">Adjust ${role.label} color</span>
            <input type="color" value="${color}" data-index="${i}" aria-label="${role.label} color picker" />
          </label>
          <div class="swatch-meta">
            <span class="swatch-role">${role.label}</span>
            <input class="swatch-hex" value="${color}" data-index="${i}" spellcheck="false" maxlength="7" aria-label="${role.label} hex code" />
          </div>
          <button type="button" class="icon-btn btn-lock" data-index="${i}" aria-pressed="${locked}" aria-label="${locked ? "Unlock" : "Lock"} ${role.label}" title="${locked ? "Unlock" : "Lock"} this color">
            ${locked ? ICONS.lock : ICONS.unlock}
          </button>
          <button type="button" class="icon-btn btn-copy" data-index="${i}" aria-label="Copy ${role.label} hex" title="Copy hex">
            ${ICONS.copy}
          </button>
        </li>`;
    }).join("");
  }

  function applySilhouette() {
    els.stageName.textContent = state.name;
    els.paletteName.textContent = state.name;
    els.themeNote.textContent = themeById(state.themeId).desc;
    if (els.stageGlow) {
      const g = hexToRgb(state.colors[0]);
      els.stageGlow.style.background =
        `radial-gradient(ellipse 72% 56% at 50% 42%, rgba(${Math.round(g.r * 255)}, ${Math.round(g.g * 255)}, ${Math.round(g.b * 255)}, 0.55) 0%, transparent 70%)`;
    }
    colorizeGarment();
    renderStrip();
  }

  /* ---------- real garment renderer: photo colorize engine ----------
     The stage garment is a real photograph (garment-base.webp: a gray
     jumpsuit on a ghost mannequin, gold collar ring + belt buckle).
     At load we read its pixels once and precompute luminance, a shading
     curve, and zone masks (field / accent belt band / metal / trim
     cuffs+hems). A palette change then re-runs only the colorize pass
     over typed arrays: each fabric pixel is multiplied by the role
     color through the photo's own luminance, so folds, weave and tonal
     range survive. Metal keeps its specular highlights. Background
     pixels stay transparent so the studio stage shows through. */

  const ZONE_BG = 0;
  const ZONE_FIELD = 1;
  const ZONE_ACCENT = 2;
  const ZONE_METAL = 3;
  const ZONE_TRIM = 4;

  const garment = {
    ready: false,
    failed: false,
    queued: false,
    W: 0,
    H: 0,
    zone: null,   // Uint8Array zone per pixel
    shade: null,  // Float32Array fabric shading multiplier per pixel
    alpha: null,  // Uint8Array alpha per pixel (feathered silhouette edge)
    mShade: null, // Float32Array metal brightness per pixel
    spec: null,   // Float32Array specular keep-original factor per pixel
    src: null,    // Uint8ClampedArray original RGB (for specular blend)
    out: null,    // ImageData reused every pass
    ctx: null,
  };

  function garmentInit() {
    const img = els.garmentPhoto;
    const canvas = els.garmentCanvas;
    if (!img || !canvas) return;
    garment.ctx = canvas.getContext("2d", { alpha: true });
    const fail = () => {
      garment.failed = true; // the <img> fallback stays visible
    };
    const build = () => {
      try {
        garmentBuild(img);
        garment.ready = true;
        canvas.width = garment.W;
        canvas.height = garment.H;
        colorizeGarment();
        img.classList.add("is-covered");
      } catch (err) {
        fail();
      }
    };
    if (img.complete && img.naturalWidth > 0) build();
    else {
      img.addEventListener("load", build, { once: true });
      img.addEventListener("error", fail, { once: true });
    }
    canvas.addEventListener("click", () => {
      const row = els.swatches.querySelector('.swatch[data-index="1"] .swatch-hex');
      if (row) row.focus();
    });
    canvas.addEventListener("mouseenter", () => canvas.classList.add("is-hot"));
    canvas.addEventListener("mouseleave", () => canvas.classList.remove("is-hot"));
  }

  function garmentBuild(img) {
    const MAXW = 1152; // full native width of the garment photo — ~3.4x the CSS display width, retina-sharp even on 3x phone screens
    const scale = Math.min(1, MAXW / img.naturalWidth);
    const W = Math.max(2, Math.round(img.naturalWidth * scale));
    const H = Math.max(2, Math.round(img.naturalHeight * scale));
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d", { willReadFrequently: true });
    octx.drawImage(img, 0, 0, W, H);
    const data = octx.getImageData(0, 0, W, H).data;
    const n = W * H;
    const zone = new Uint8Array(n);
    const shade = new Float32Array(n);
    const alpha = new Uint8Array(n);
    const mShade = new Float32Array(n);
    const spec = new Float32Array(n);
    const lum = new Float32Array(n);
    const isFabric = new Uint8Array(n);
    const isMetal = new Uint8Array(n);

    for (let i = 0; i < n; i++) {
      const r = data[i * 4] / 255;
      const g = data[i * 4 + 1] / 255;
      const b = data[i * 4 + 2] / 255;
      const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      lum[i] = L;
      const mx = Math.max(r, g, b);
      const mn = Math.min(r, g, b);
      const sat = mx > 0 ? (mx - mn) / mx : 0;
      if (L > 0.1) {
        isFabric[i] = 1;
        // warm + saturated = the gold collar ring and belt buckle
        if (sat > 0.16 && r > b * 1.4 && g > b * 1.08 && r > 0.22) isMetal[i] = 1;
      }
      shade[i] = Math.min(1.25, Math.max(0, 0.35 + 1.05 * Math.pow(Math.min(1, Math.max(0, L)), 1.1)));
      mShade[i] = Math.min(1.9, Math.max(0.08, L / 0.43));
      spec[i] = Math.min(1, Math.max(0, (L - 0.55) / 0.3)) * 0.6;
      alpha[i] = Math.round(255 * Math.min(1, Math.max(0, (L - 0.055) / 0.1)));
    }

    // collar-zone rescue: dim bronze at the ring tips still counts as metal
    for (let y = Math.floor(H * 0.055); y < H * 0.14; y++) {
      for (let x = Math.floor(W * 0.395); x < W * 0.605; x++) {
        const i = y * W + x;
        if (!isFabric[i] || isMetal[i]) continue;
        const r = data[i * 4] / 255;
        const g = data[i * 4 + 1] / 255;
        const b = data[i * 4 + 2] / 255;
        const mx = Math.max(r, g, b);
        const mn = Math.min(r, g, b);
        const sat = mx > 0 ? (mx - mn) / mx : 0;
        if (sat > 0.05 && r > b * 1.15 && r > 0.14) isMetal[i] = 1;
      }
    }

    // trim cuffs: outer bands of each row's fabric span near the sleeve ends
    const cuffTop = Math.floor(H * 0.408);
    const cuffBot = Math.floor(H * 0.472);
    const rowEdge = new Uint8Array(n);
    for (let y = cuffTop; y < cuffBot; y++) {
      let lo = -1;
      let hi = -1;
      for (let x = 0; x < W; x++) {
        if (isFabric[y * W + x]) {
          if (lo < 0) lo = x;
          hi = x;
        }
      }
      if (lo < 0 || hi - lo < 10) continue;
      const band = Math.floor((hi - lo) * 0.075);
      for (let x = lo; x < lo + band; x++) rowEdge[y * W + x] = 1;
      for (let x = hi - band; x <= hi; x++) rowEdge[y * W + x] = 1;
    }

    for (let y = 0; y < H; y++) {
      const yn = y / H;
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (!isFabric[i]) continue;
        if (isMetal[i]) {
          zone[i] = ZONE_METAL;
          alpha[i] = 255;
          continue;
        }
        const xn = x / W;
        if (yn >= 0.292 && yn <= 0.332 && xn >= 0.35 && xn <= 0.65) {
          zone[i] = ZONE_ACCENT; // the waist belt band (buckle stays metal)
        } else if (rowEdge[i] || yn >= 0.895) {
          zone[i] = ZONE_TRIM; // sleeve cuffs + pant hems
        } else {
          zone[i] = ZONE_FIELD;
        }
      }
    }

    garment.W = W;
    garment.H = H;
    garment.zone = zone;
    garment.shade = shade;
    garment.alpha = alpha;
    garment.mShade = mShade;
    garment.spec = spec;
    garment.src = data;
    garment.out = new ImageData(W, H);
  }

  function colorizeGarment() {
    if (!garment.ready) return;
    if (garment.queued) return;
    garment.queued = true;
    requestAnimationFrame(() => {
      garment.queued = false;
      colorizeNow();
    });
  }

  function colorizeNow() {
    if (!garment.ready || !garment.ctx) return;
    const { zone, shade, alpha, mShade, spec, src, out } = garment;
    const d = out.data;
    const n = garment.W * garment.H;
    const field = hexToRgb(state.colors[1]);
    const accent = hexToRgb(state.colors[2]);
    const metal = hexToRgb(state.colors[3]);
    const trim = hexToRgb(state.colors[4]);
    for (let i = 0; i < n; i++) {
      const z = zone[i];
      const o = i * 4;
      if (z === ZONE_BG) {
        d[o + 3] = 0;
        continue;
      }
      if (z === ZONE_METAL) {
        const ms = mShade[i];
        const sp = spec[i];
        const inv = 1 - sp;
        d[o] = (metal.r * ms * inv + (src[o] / 255) * sp) * 255;
        d[o + 1] = (metal.g * ms * inv + (src[o + 1] / 255) * sp) * 255;
        d[o + 2] = (metal.b * ms * inv + (src[o + 2] / 255) * sp) * 255;
        d[o + 3] = 255;
        continue;
      }
      const c = z === ZONE_FIELD ? field : z === ZONE_ACCENT ? accent : trim;
      const s = shade[i];
      d[o] = c.r * s * 255;
      d[o + 1] = c.g * s * 255;
      d[o + 2] = c.b * s * 255;
      d[o + 3] = alpha[i];
    }
    garment.ctx.putImageData(out, 0, 0);
  }

  function gradientStops() {
    return state.colors
      .map((c, i) => `${c} ${Math.round((i / (state.colors.length - 1)) * 100)}%`)
      .join(", ");
  }

  function renderStrip() {
    if (!els.paletteStrip) return;
    els.paletteStrip.style.background = `linear-gradient(90deg, ${gradientStops()})`;
    els.paletteStrip.setAttribute(
      "aria-label",
      `Current palette gradient: ${ROLES.map((r, i) => `${r.label} ${state.colors[i]}`).join(", ")}`
    );
  }

  function cssGradient() {
    const stops = state.colors
      .map((c, i) => `${c.toUpperCase()} ${Math.round((i / (state.colors.length - 1)) * 100)}%`)
      .join(", ");
    return `background: linear-gradient(90deg, ${stops});`;
  }

  async function downloadStrip() {
    const width = 1500;
    const height = 340;
    const SCALE = 2; // export at 2x: 3000x680 PNG, drawn in logical 1500x340 coordinates
    const canvas = document.createElement("canvas");
    canvas.width = width * SCALE;
    canvas.height = height * SCALE;
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.fillStyle = "#070709";
    ctx.fillRect(0, 0, width, height);
    const grad = ctx.createLinearGradient(60, 0, width - 60, 0);
    state.colors.forEach((c, i) => {
      grad.addColorStop(i / (state.colors.length - 1), c);
    });
    ctx.fillStyle = grad;
    ctx.fillRect(60, 50, width - 120, 130);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.strokeRect(60.5, 50.5, width - 121, 129);
    const seg = (width - 120) / state.colors.length;
    state.colors.forEach((color, i) => {
      const x = 60 + i * seg;
      ctx.fillStyle = "#9a9486";
      ctx.font = "500 17px 'Sora', sans-serif";
      ctx.fillText(ROLES[i].label.toUpperCase(), x + 4, 232);
      ctx.fillStyle = "#f3ead7";
      ctx.font = "500 21px 'IBM Plex Mono', monospace";
      ctx.fillText(color.toUpperCase(), x + 4, 264);
    });
    ctx.fillStyle = "#9a9486";
    ctx.font = "400 16px 'Sora', sans-serif";
    ctx.fillText(`${state.name}  ·  Neon Sankofa Colorways — ${themeById(state.themeId).name}`, 60, 312);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    const a = document.createElement("a");
    const slug = state.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    a.href = URL.createObjectURL(blob);
    a.download = `neon-sankofa-${slug || "palette"}-strip.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Palette strip PNG downloaded.");
  }

  function renderAll() {
    renderSwatches();
    applySilhouette();
    writeHash();
  }

  /* ---------- hash state (shareable, still local) ---------- */

  function writeHash() {
    const params = new URLSearchParams();
    params.set("t", state.themeId);
    params.set("c", state.colors.map((c) => c.slice(1)).join("-"));
    params.set("n", state.name);
    const lockBits = state.locked.map((v) => (v ? "1" : "0")).join("");
    if (lockBits !== "00000") params.set("l", lockBits);
    history.replaceState(null, "", "#" + params.toString());
  }

  function readHash() {
    const raw = location.hash.replace(/^#/, "");
    if (!raw) return false;
    const params = new URLSearchParams(raw);
    const t = params.get("t");
    const c = params.get("c");
    const n = params.get("n");
    const l = params.get("l");
    if (t && themeById(t).id === t) state.themeId = t;
    if (c) {
      const parts = c.split("-").map((p) => normalizeHex(p));
      if (parts.length === 5 && parts.every(Boolean)) state.colors = parts;
    }
    if (n) state.name = n.slice(0, 48);
    if (l && /^\d{5}$/.test(l)) state.locked = l.split("").map((ch) => ch === "1");
    return true;
  }

  /* ---------- actions ---------- */

  function generate({ surprise } = {}) {
    if (surprise) {
      state.themeId = THEMES[Math.floor(Math.random() * THEMES.length)].id;
      const radio = els.themeList.querySelector(`input[value="${state.themeId}"]`);
      if (radio) radio.checked = true;
    }
    const allLocked = state.locked.every(Boolean);
    if (allLocked) {
      toast("All five colors are locked. Unlock one to generate.");
      return;
    }
    state.serial += 1;
    state.colors = generateColors(state.themeId, state.colors, state.locked);
    if (!nameWasCustom()) state.name = makeName(state.themeId, state.serial);
    renderAll();
    if (els.silhouetteWrap) {
      els.silhouetteWrap.classList.remove("is-refreshing");
      void els.silhouetteWrap.offsetWidth;
      els.silhouetteWrap.classList.add("is-refreshing");
      clearTimeout(generate._pulseT);
      generate._pulseT = setTimeout(() => els.silhouetteWrap.classList.remove("is-refreshing"), 400);
    }
    if (els.btnGenerate) {
      els.btnGenerate.classList.add("is-busy");
      clearTimeout(generate._busyT);
      generate._busyT = setTimeout(() => els.btnGenerate.classList.remove("is-busy"), 320);
    }
  }

  let customName = false;
  function nameWasCustom() {
    return customName;
  }

  function toast(message) {
    els.toast.hidden = false;
    els.toast.textContent = message;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      els.toast.hidden = true;
    }, 2200);
  }

  function flashCopied(btn) {
    if (!btn || btn.classList.contains("is-copied")) return;
    const original = btn.innerHTML;
    btn.classList.add("is-copied");
    if (btn.classList.contains("btn-copy")) btn.innerHTML = ICONS.check;
    clearTimeout(btn._copyT);
    btn._copyT = setTimeout(() => {
      btn.classList.remove("is-copied");
      if (btn.classList.contains("btn-copy")) btn.innerHTML = original;
    }, 1200);
  }

  async function copyText(text, okMessage) {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMessage);
    } catch (err) {
      // Fallback for file:// or denied clipboard
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast(okMessage);
      } catch (e) {
        toast("Could not copy. Select the hex instead.");
      }
      ta.remove();
    }
  }

  function allHexBlock() {
    return ROLES.map((role, i) => `${role.label.padEnd(8, " ")}${state.colors[i].toUpperCase()}`).join("\n")
      + `\n\n${state.name}\nNeon Sankofa Colorways — ${themeById(state.themeId).name}`;
  }

  async function exportPng() {
    const width = 1600;
    const height = 1000;
    const SCALE = 2; // export at 2x: 3200x2000 PNG, drawn in logical 1600x1000 coordinates
    const canvas = document.createElement("canvas");
    canvas.width = width * SCALE;
    canvas.height = height * SCALE;
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);

    ctx.fillStyle = "#070709";
    ctx.fillRect(0, 0, width, height);

    const night = ctx.createRadialGradient(200, 0, 40, 200, 0, 800);
    night.addColorStop(0, "rgba(42,63,143,0.28)");
    night.addColorStop(1, "rgba(7,7,9,0)");
    ctx.fillStyle = night;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(212,160,23,0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, width - 80, height - 80);

    ctx.fillStyle = "#d4a017";
    ctx.font = "500 22px 'Sora', sans-serif";
    ctx.letterSpacing = "0.2em";
    ctx.fillText("NEON SANKOFA  ·  COLORWAYS", 80, 110);

    ctx.fillStyle = "#f3ead7";
    ctx.font = "700 54px 'Syne', serif";
    ctx.letterSpacing = "0";
    ctx.fillText(state.name, 80, 180);

    ctx.fillStyle = "#9a9486";
    ctx.font = "400 22px 'Sora', sans-serif";
    ctx.fillText(themeById(state.themeId).name, 80, 220);

    if (garment.ready && els.garmentCanvas) {
      const gh = 860;
      const gw = Math.round((gh * garment.W) / garment.H);
      ctx.drawImage(els.garmentCanvas, 1036, 80, gw, gh);
    } else if (els.garmentPhoto && els.garmentPhoto.naturalWidth > 0) {
      const gh = 860;
      const gw = Math.round((gh * els.garmentPhoto.naturalWidth) / els.garmentPhoto.naturalHeight);
      ctx.drawImage(els.garmentPhoto, 1036, 80, gw, gh);
    }

    const sw = 170;
    const sh = 420;
    const startX = 80;
    const startY = 300;
    const gap = 18;
    state.colors.forEach((color, i) => {
      const x = startX + i * (sw + gap);
      ctx.fillStyle = color;
      ctx.fillRect(x, startY, sw, sh);
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.strokeRect(x + 0.5, startY + 0.5, sw - 1, sh - 1);
      ctx.fillStyle = contrastText(color);
      ctx.font = "500 16px 'Sora', sans-serif";
      ctx.fillText(ROLES[i].label.toUpperCase(), x + 16, startY + sh - 48);
      ctx.font = "500 18px 'IBM Plex Mono', monospace";
      ctx.fillText(color.toUpperCase(), x + 16, startY + sh - 22);
    });

    ctx.fillStyle = "#9a9486";
    ctx.font = "400 16px 'Sora', sans-serif";
    ctx.fillText("Afrofuturist fashion, styled for real life.  ·  Free studio tool.", 80, 920);
    ctx.fillText("Kente- and adire-inspired palettes borrow color language, not specific cloths.", 80, 944);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    const a = document.createElement("a");
    const slug = state.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    a.href = URL.createObjectURL(blob);
    a.download = `neon-sankofa-${slug || "palette"}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Palette PNG downloaded.");
  }

  function openProModal(feature) {
    const bodies = {
      batch: "Batch export would download a PNG board for every theme in one pass. It is a planned Pro extra. Payment is not wired in this prototype, and nothing will be charged or unlocked.",
      patterns: "Pattern swatches — adire-inspired resists and kente-inspired bands — are a planned Pro extra. They would be color-language tools, not copies of specific cloths. Payment is not wired in this prototype.",
    };
    els.proModalBody.textContent = bodies[feature] || els.proModalBody.dataset.default || els.proModalBody.textContent;
    if (typeof els.proModal.showModal === "function") {
      els.proModal.showModal();
    } else {
      toast("Pro is a placeholder. Payment is not wired.");
    }
  }

  /* ---------- events ---------- */

  function bind() {
    els.themeList.addEventListener("change", (e) => {
      if (e.target.name !== "theme") return;
      state.themeId = e.target.value;
      customName = false;
      state.serial += 1;
      state.colors = generateColors(state.themeId, state.colors, state.locked);
      state.name = makeName(state.themeId, state.serial);
      renderAll();
    });

    els.btnGenerate.addEventListener("click", () => generate());
    els.btnSurprise.addEventListener("click", () => generate({ surprise: true }));

    els.swatches.addEventListener("click", (e) => {
      const lockBtn = e.target.closest(".btn-lock");
      const copyBtn = e.target.closest(".btn-copy");
      if (lockBtn) {
        const i = Number(lockBtn.dataset.index);
        state.locked[i] = !state.locked[i];
        renderSwatches();
        writeHash();
        return;
      }
      if (copyBtn) {
        const i = Number(copyBtn.dataset.index);
        copyText(state.colors[i].toUpperCase(), `${ROLES[i].label} ${state.colors[i].toUpperCase()} copied.`);
        flashCopied(copyBtn);
      }
    });

    els.swatches.addEventListener("input", (e) => {
      if (e.target.type === "color") {
        const i = Number(e.target.dataset.index);
        const hex = normalizeHex(e.target.value);
        if (!hex) return;
        state.colors[i] = hex;
        const row = e.target.closest(".swatch");
        row.querySelector(".swatch-chip").style.background = hex;
        row.querySelector(".swatch-hex").value = hex;
        applySilhouette();
        writeHash();
      }
    });

    function applyHexInput(input) {
      const i = Number(input.dataset.index);
      const hex = normalizeHex(input.value);
      if (!hex) {
        input.value = state.colors[i];
        toast("Use a 3- or 6-digit hex code.");
        return;
      }
      state.colors[i] = hex;
      renderAll();
    }

    els.swatches.addEventListener("change", (e) => {
      if (!e.target.classList.contains("swatch-hex")) return;
      applyHexInput(e.target);
    });

    els.swatches.addEventListener("keydown", (e) => {
      if (!e.target.classList.contains("swatch-hex")) return;
      if (e.key === "Enter") {
        e.preventDefault();
        applyHexInput(e.target);
        e.target.blur();
      }
    });

    els.swatches.addEventListener("mouseover", (e) => highlight(e, true));
    els.swatches.addEventListener("mouseout", (e) => highlight(e, false));
    els.swatches.addEventListener("focusin", (e) => highlight(e, true));
    els.swatches.addEventListener("focusout", (e) => highlight(e, false));

    els.btnCopyAll.addEventListener("click", () => {
      copyText(allHexBlock(), "All hex codes copied.");
      flashCopied(els.btnCopyAll);
    });
    if (els.btnCopyCss) els.btnCopyCss.addEventListener("click", () => {
      copyText(cssGradient(), "CSS gradient copied.");
      flashCopied(els.btnCopyCss);
    });
    if (els.btnDownloadStrip) els.btnDownloadStrip.addEventListener("click", () => {
      downloadStrip().catch(() => toast("Could not download the strip."));
    });
    els.btnExport.addEventListener("click", () => {
      exportPng().catch(() => toast("Could not export the PNG."));
    });

    els.btnRename.addEventListener("click", () => {
      els.paletteName.focus();
      const range = document.createRange();
      range.selectNodeContents(els.paletteName);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    });

    els.paletteName.addEventListener("input", () => {
      customName = true;
      state.name = els.paletteName.textContent.trim().slice(0, 48) || state.name;
      els.stageName.textContent = state.name;
    });
    els.paletteName.addEventListener("blur", () => {
      if (!els.paletteName.textContent.trim()) {
        customName = false;
        state.name = makeName(state.themeId, state.serial);
        els.paletteName.textContent = state.name;
      }
      writeHash();
    });
    els.paletteName.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        els.paletteName.blur();
      }
    });

    document.querySelectorAll("[data-pro-feature]").forEach((btn) => {
      btn.addEventListener("click", () => openProModal(btn.dataset.proFeature));
    });
    if (els.proModalClose) els.proModalClose.addEventListener("click", () => els.proModal.close());
    if (els.proModalPay) els.proModalPay.addEventListener("click", (e) => {
      e.preventDefault();
    });

    document.addEventListener("keydown", (e) => {
      if (e.target.closest("input, [contenteditable='true'], textarea, dialog")) return;
      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        generate();
      }
    });
  }

  function highlight(e, on) {
    const row = e.target.closest(".swatch");
    if (!row) return;
    setHot(row.dataset.role, on);
  }

  function setHot(role, on) {
    document.querySelectorAll(`[data-role="${role}"]`).forEach((el) => {
      el.classList.toggle("is-hot", on);
    });
    if (els.garmentCanvas) els.garmentCanvas.classList.toggle("is-hot", on);
  }

  /* ---------- init ---------- */

  function init() {
    els.themeList = document.getElementById("theme-list");
    els.themeCount = document.getElementById("theme-count");
    els.themeNote = document.getElementById("theme-note");
    els.swatches = document.getElementById("swatches");
    els.silhouetteWrap = document.getElementById("silhouette-wrap");
    els.paletteName = document.getElementById("palette-name");
    els.stageName = document.getElementById("stage-name");
    els.btnGenerate = document.getElementById("btn-generate");
    els.btnSurprise = document.getElementById("btn-surprise");
    els.btnCopyAll = document.getElementById("btn-copy-all");
    els.paletteStrip = document.getElementById("palette-strip");
    els.btnCopyCss = document.getElementById("btn-copy-css");
    els.btnDownloadStrip = document.getElementById("btn-download-strip");
    els.btnExport = document.getElementById("btn-export");
    els.btnRename = document.getElementById("btn-rename");
    els.garmentPhoto = document.getElementById("garment-photo");
    els.garmentCanvas = document.getElementById("garment-canvas");
    els.stageGlow = document.getElementById("stage-glowbg");
    els.toast = document.getElementById("toast");
    els.proModal = document.getElementById("pro-modal");
    els.proModalBody = document.getElementById("pro-modal-body");
    els.proModalClose = document.getElementById("pro-modal-close");
    els.proModalPay = document.getElementById("pro-modal-pay");

    const hadHash = readHash();
    if (!hadHash) {
      state.colors = generateColors(state.themeId);
      state.name = makeName(state.themeId, state.serial);
    }
    renderThemes();
    bind();
    renderAll();
    garmentInit();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
