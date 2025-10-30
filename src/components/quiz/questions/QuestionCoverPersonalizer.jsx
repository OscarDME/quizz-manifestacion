import { useMemo, useRef, useLayoutEffect, useState } from "react";

/* =========================================================
   AutoFitText: mide y escala el texto para que no se corte
   ========================================================= */
function AutoFitText({ children, x = 300, y, maxWidth, fontSize, ...rest }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { width } = el.getBBox();
    const s = Math.min(1, maxWidth / (width || 1));
    setScale(s);
  }, [children, fontSize, maxWidth]);

  return (
    <g transform={`translate(${x},0) scale(${scale}) translate(${-x},0)`}>
      <text ref={ref} x={x} y={y} fontSize={fontSize} textAnchor="middle" {...rest}>
        {children}
      </text>
    </g>
  );
}

/* ==============================================
   Helpers para derivar tonos desde un color base
   ============================================== */
function shade(hex, amt = 0) {
  const hsl = hexToHsl(hex);
  hsl.l = Math.max(0, Math.min(1, hsl.l + amt));
  return hslToHex(hsl);
}
function hexToHsl(hex) {
  const n = hex.replace("#", "");
  const bigint = parseInt(n.length === 3 ? n.split("").map(c => c + c).join("") : n, 16);
  const r = ((bigint >> 16) & 255) / 255;
  const g = ((bigint >> 8) & 255) / 255;
  const b = (bigint & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h, s, l };
}
function hslToHex({ h, s, l }) {
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  let r, g, b;
  if (s === 0) { r = g = b = l; }
  else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  const toHex = v => Math.round(v * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/* ==========================================
   Fondos con textura (claro y oscuro)
   ========================================== */
function BackgroundFX({ base }) {
  const dark  = shade(base, -0.14);
  const mid   = shade(base, -0.03);
  const light = shade(base,  0.10);

  return (
    <>
      <defs>
        {/* Gradiente diagonal suave (sin hotspot) */}
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1"
          gradientTransform="rotate(12 .5 .5)">
          <stop offset="0%"   stopColor={light} />
          <stop offset="15%"  stopColor={mid} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>

        {/* Dos glows enormes y MUY sutiles para dar volumen sin “quemar” la esquina */}
        <radialGradient id="bgGlow1" cx="35%" cy="25%" r="75%">
          <stop offset="0%"   stopColor="#fff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bgGlow2" cx="70%" cy="80%" r="85%">
          <stop offset="0%"   stopColor="#fff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>

        {/* Viñeta más ligera */}
        <radialGradient id="bgVignette" cx="50%" cy="55%" r="72%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.10" />
        </radialGradient>

        {/* Grano más fino y menos visible */}
        <filter id="bgNoise" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.025" />
          </feComponentTransfer>
        </filter>
      </defs>

      {/* Capas */}
      <rect x="0" y="0" width="600" height="800" fill="url(#bgGrad)" />
      <rect x="0" y="0" width="600" height="800" fill="url(#bgGlow1)" />
      <rect x="0" y="0" width="600" height="800" fill="url(#bgGlow2)" />
      <rect x="0" y="0" width="600" height="800" fill="url(#bgVignette)" />
      <rect x="0" y="0" width="600" height="800" filter="url(#bgNoise)" />
    </>
  );
}


function DarkFX() {
  return (
    <>
      <defs>
        <linearGradient id="darkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#171717" />
          <stop offset="60%" stopColor="#0f0f0f" />
          <stop offset="100%" stopColor="#121212" />
        </linearGradient>
        <radialGradient id="darkVignette" cx="50%" cy="55%" r="70%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.25" />
        </radialGradient>
        <filter id="darkNoise" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer><feFuncA type="table" tableValues="0 0.06" /></feComponentTransfer>
        </filter>

        {/* Gradiente dorado (para texto/motif) */}
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#f7e27d" />
          <stop offset="35%"  stopColor="#f0c14a" />
          <stop offset="65%"  stopColor="#d4a135" />
          <stop offset="100%" stopColor="#ffef9a" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="600" height="800" fill="url(#darkGrad)" />
      <rect x="0" y="0" width="600" height="800" fill="url(#darkVignette)" />
      <rect x="0" y="0" width="600" height="800" filter="url(#darkNoise)" />
    </>
  );
}

/* ===========================
   Paletas (7 opciones)
   - Primeras 3: modo oscuro
   - Últimas 4: como antes
   =========================== */
const PALETTES = [
  // Modo oscuro con acentos
  { id: "rose",  label: "Pink onyx",   mode: "dark",  accent: "#f48fc0ff" },
  { id: "lemon", label: "Gold onyx",   mode: "dark",  accent: "gold" }, // usa gradiente
  { id: "sky",   label: "Blue onyx",   mode: "dark",  accent: "#A7D2F5" },

  // Fondos claros con gradiente + texto blanco
  { id: "lilac", label: "Lilac",       mode: "light", bg: "#C9B7EA" },
  { id: "peach", label: "Peach",       mode: "light", bg: "#F6B2B8" },
  { id: "mint",  label: "Mint",        mode: "light", bg: "#BBDFAF" },
  { id: "baby",  label: "Baby blue",   mode: "light", bg: "#84b1cbff" },
];

/* ============================================
   Motifs en SVG (estrella/corazón/mariposa/flor)
   ============================================ */
function MotifSVG({ id, size = 100, fill = "currentColor", stroke = "none", strokeWidth = 0 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      {id === "star" && (
        <polygon
          points="50,8 61.8,35.5 91,38 68,56.5 74.9,85 50,69.5 25.1,85 32,56.5 9,38 38.2,35.5"
          fill={fill} stroke={stroke} strokeWidth={strokeWidth}
        />
      )}
      {id === "heart" && (
        <path
          d="M50 82 L18 50 C9 41 9 27 19 20 C27 14 38 16 44 23 L50 30 L56 23 C62 16 73 14 81 20 C91 27 91 41 82 50 Z"
          fill={fill} stroke={stroke} strokeWidth={strokeWidth}
        />
      )}
      {id === "butterfly" && (
        <>
          <path d="M48 50 C28 30, 15 22, 12 35 C10 44, 18 52, 30 54 C15 56,  8 65, 14 74 C20 83, 34 75, 48 60 Z" fill={fill}/>
          <path d="M52 50 C72 30, 85 22, 88 35 C90 44, 82 52, 70 54 C85 56, 92 65, 86 74 C80 83, 66 75, 52 60 Z" fill={fill}/>
          <rect x="47" y="38" width="6" height="28" rx="3" fill={fill}/>
          <path d="M50 38 C48 30, 42 26, 38 26" stroke={fill} strokeWidth="2" fill="none"/>
          <path d="M50 38 C52 30, 58 26, 62 26" stroke={fill} strokeWidth="2" fill="none"/>
        </>
      )}
      {id === "lotus" && (
        <>
          <path d="M50 20 C55 34, 60 44, 50 58 C40 44, 45 34, 50 20 Z" fill={fill}/>
          <path d="M34 28 C40 36, 44 46, 36 58 C28 46, 30 36, 34 28 Z" fill={fill}/>
          <path d="M66 28 C70 36, 72 46, 64 58 C56 46, 60 36, 66 28 Z" fill={fill}/>
          <path d="M22 44 C30 46, 34 52, 34 60 C26 58, 20 52, 22 44 Z" fill={fill}/>
          <path d="M78 44 C80 52, 74 58, 66 60 C66 52, 70 46, 78 44 Z" fill={fill}/>
          <ellipse cx="50" cy="65" rx="26" ry="6" fill={fill}/>
        </>
      )}
    </svg>
  );
}

/* ============================================
   Tema calculado por paletteId (colores de texto)
   ============================================ */
function useTheme(paletteId) {
  const p = PALETTES.find(x => x.id === paletteId) || PALETTES[0];

  if (p.mode === "dark") {
    const isGold = p.accent === "gold";
    return {
      mode: "dark",
      Background: DarkFX,
      titleFill: isGold ? "url(#goldGrad)" : p.accent,
      subtitleFill: isGold ? "url(#goldGrad)" : p.accent,
      motifFill: isGold ? "url(#goldGrad)" : p.accent,
    };
  }

  // light
  return {
    mode: "light",
    Background: (props) => <BackgroundFX base={p.bg} {...props} />,
    titleFill: "#ffffff",
    subtitleFill: "#ffffff",
    motifFill: "#ffffff",
  };
}

/* =========================================================
   CoverSVG
   ========================================================= */
export function CoverSVG({ paletteId = "rose", name = "TU NOMBRE", motif = "star" }) {
  const safeName = (name || "TU NOMBRE").toString().trim().toUpperCase();
  const CONTENT_X = 40;
  const CONTENT_W = 600 - CONTENT_X * 2;
  const motifSize = 350;

  const theme = useTheme(paletteId);
  const Background = theme.Background;

  return (
    <svg viewBox="0 0 600 800" className="w-full h-auto rounded-3xl shadow-xl">
      <Background />

      {/* Títulos */}
      <AutoFitText
        y={120}
        maxWidth={CONTENT_W}
        fontSize={54}
        fill={theme.titleFill}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
      >
        Tu Código de
      </AutoFitText>

      <AutoFitText
        y={230}
        maxWidth={CONTENT_W}
        fontSize={86}
        fill={theme.titleFill}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="800"
      >
        Manifestación
      </AutoFitText>

      {/* Subtítulo */}
      <AutoFitText
        y={270}
        maxWidth={CONTENT_W}
        fontSize={20}
        fill={theme.subtitleFill}
        opacity={theme.mode === "dark" ? 0.9 : 0.9}
        fontFamily="Inter, system-ui, sans-serif"
      >
        Técnicas y rituales para atraer éxito, amor y abundancia
      </AutoFitText>

      {/* Motivo SVG centrado */}
      <g transform={`translate(300,520) translate(${-motifSize/2},${-motifSize/2})`}>
        <MotifSVG id={motif} size={motifSize} fill={theme.motifFill} />
      </g>

      {/* “Escrito para” */}
      <text
        x="50%"
        y="700"
        textAnchor="middle"
        fill={theme.subtitleFill}
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="20"
        opacity="0.9"
      >
        Escrito para
      </text>
      <text
        x="50%"
        y="735"
        textAnchor="middle"
        fill={theme.titleFill}
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="800"
        fontSize="32"
      >
        {safeName}
      </text>
    </svg>
  );
}

/* =========================================================
   Selector / Personalizador
   ========================================================= */
export function QuestionCoverPersonalizer({
  question = "Personaliza la portada de tu libro:",
  subtitle = "Elige un color y una ilustración. Podrás cambiarlo luego.",
  onSelect,
  name = "María",
  defaultPaletteId = "rose",
  defaultMotifId = "star",
}) {
  const [paletteId, setPaletteId] = useState(defaultPaletteId);
  const [motifId, setMotifId] = useState(defaultMotifId);

  const handleContinue = () => onSelect?.({ paletteId, motifId });

  // estilo del swatch (los 3 primeros con triángulo negro)
  const swatchStyle = (p) => {
    if (p.mode === "dark") {
      const accent =
        p.id === "rose" ? "#F5C0DA" :
        p.id === "lemon" ? "#E9C14A" :
        "#A7D2F5";
      return {
        backgroundImage:
          `linear-gradient(135deg, #111 0 36%, rgba(0,0,0,0) 36%), linear-gradient(${accent}, ${accent})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      };
    }
    return { background: p.bg };
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-2">{question}</h2>
      {subtitle && <p className="text-gray-600 mb-4">{subtitle}</p>}

      {/* Portada */}
      <div className="w-full flex justify-center mb-6">
        <div className="max-w-md w-[min(92vw,460px)]">
          <CoverSVG paletteId={paletteId} name={name || "Tu nombre"} motif={motifId} />
        </div>
      </div>

      {/* Colores */}
      <div className="mb-4">
        <p className="text-sm font-medium mb-2">Elige color:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {PALETTES.map((p) => {
            const active = p.id === paletteId;
            return (
              <button
                key={p.id}
                onClick={() => setPaletteId(p.id)}
                className={`relative w-10 h-10 rounded-xl border shadow-sm transition
                  ${active ? "ring-2 ring-[var(--color-primary)]" : "ring-0"}`}
                style={{ ...swatchStyle(p), borderColor: "#e5e7eb" }}
                aria-label={p.label}
              >
                {active && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full
                                   bg-[var(--color-primary)] text-white text-xs
                                   flex items-center justify-center shadow">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ilustraciones */}
      <div className="mb-6">
        <p className="text-sm font-medium mb-2">Elige una ilustración:</p>
        <div className="flex justify-center gap-3">
          {["star","heart","butterfly","lotus"].map((id) => {
            const active = id === motifId;
            return (
              <button
                key={id}
                onClick={() => setMotifId(id)}
                className={`w-12 h-12 rounded-xl border flex items-center justify-center
                            transition shadow-sm ${active ? "ring-2 ring-[var(--color-primary)]" : ""}`}
                style={{ borderColor: "#d6d3d1", background: "#ffffff80" }}
                aria-label={id}
              >
                <div style={{ width: 22, height: 22, color: "#333" }}>
                  <MotifSVG id={id} size={22} fill="currentColor" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={handleContinue}
        className="w-full py-3 rounded-full font-semibold text-lg text-white
                   bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/95
                   ring-2 ring-[var(--color-primary)]/40 shadow-md hover:shadow-lg
                   transition"
      >
        Continuar
      </button>
    </div>
  );
}
