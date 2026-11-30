/**
 * PixelSky — KingPrun-style pixel-art night sky.
 *
 * Key features:
 * - Volumetric lobed pixel clouds with dark inner details (matches reference).
 * - Plus (+) stars, diamond sparkles (4-arm), and 2×2 dot glints.
 * - Three depth layers: far (slow), mid, near (fast).
 * - Base: deep navy-purple (#1a0a3e).
 * - Non-blocking, fixed behind all content (z-0).
 */

// ─── Sparkle / Star Components ──────────────────────────────────────────────

/** 4-arm pixel sparkle — matches the diamond ✦ shapes in the reference */
function PixelSparkle({ top, left, size = 11, color = '#FDE68A', delay = '0s', cls = 'star-twinkle' }) {
  // Arms: center 1×1, 4 arms of 1px thickness radiating out
  const c = Math.floor(size / 2);
  return (
    <svg
      className={`absolute pixel-art ${cls}`}
      style={{ top, left, width: size, height: size, animationDelay: delay, display: 'block' }}
      viewBox={`0 0 ${size} ${size}`}
    >
      {/* Vertical arm */}
      <rect x={c} y={0}     width={1} height={size} fill={color} />
      {/* Horizontal arm */}
      <rect x={0} y={c}     width={size} height={1} fill={color} />
      {/* Center bright pixel */}
      <rect x={c - 1} y={c - 1} width={3} height={3} fill={color} opacity="0.9" />
    </svg>
  );
}

/** Smaller + plus star */
function PixelPlus({ top, left, size = 7, color = '#F9A8D4', delay = '0s', cls = 'star-twinkle-slow' }) {
  const c = Math.floor(size / 2);
  return (
    <svg
      className={`absolute pixel-art ${cls}`}
      style={{ top, left, width: size, height: size, animationDelay: delay, display: 'block' }}
      viewBox={`0 0 ${size} ${size}`}
    >
      <rect x={c} y={0} width={1} height={size} fill={color} />
      <rect x={0} y={c} width={size} height={1} fill={color} />
    </svg>
  );
}

/** Tiny 2×2 dot star */
function PixelDot({ top, left, size = 3, color = '#FDE68A', delay = '0s', cls = 'star-twinkle' }) {
  return (
    <div
      className={`absolute pixel-art ${cls}`}
      style={{
        top, left,
        width: size, height: size,
        backgroundColor: color,
        animationDelay: delay,
      }}
    />
  );
}

// ─── Volumetric Cloud Components ─────────────────────────────────────────────

/**
 * Large lobed cloud — matches the main cloud formations in the KingPrun reference.
 * Built from multiple overlapping rect patches at pixel-grid offsets to create
 * organic cumulus-like silhouettes with darker inner detail.
 */
function BigCloud({ top, left, animCls, animDelay, opacity = 0.82, scale = 1 }) {
  const w = Math.round(184 * scale);
  const h = Math.round(57 * scale);
  return (
    <div
      className={`${animCls} absolute`}
      style={{ top, left, opacity, animationDelay: animDelay }}
    >
      {/* viewBox is in pixel units (52×16), rendered at 5× = 260×80px */}
      <svg width={w} height={h} viewBox="0 0 52 16" className="pixel-art" style={{ display: 'block' }}>
        {/* === Cloud base layer (darkest — bottom) === */}
        <rect x="0"  y="12" width="52" height="4"  fill="#3B0764" />
        {/* === Mid body === */}
        <rect x="2"  y="8"  width="48" height="6"  fill="#5B21B6" />
        {/* === Upper body === */}
        <rect x="6"  y="5"  width="40" height="5"  fill="#6D28D9" />
        {/* === Cloud lobes (highlight lumps on top) === */}
        {/* Left lobe */}
        <rect x="4"  y="3"  width="12" height="4"  fill="#7C3AED" />
        <rect x="6"  y="1"  width="8"  height="3"  fill="#8B5CF6" />
        <rect x="8"  y="0"  width="4"  height="2"  fill="#A78BFA" />
        {/* Centre-left lobe */}
        <rect x="14" y="2"  width="10" height="4"  fill="#7C3AED" />
        <rect x="15" y="0"  width="8"  height="3"  fill="#8B5CF6" />
        <rect x="17" y="0"  width="4"  height="2"  fill="#C4B5FD" />
        {/* Centre-right lobe */}
        <rect x="26" y="1"  width="12" height="5"  fill="#7C3AED" />
        <rect x="28" y="0"  width="9"  height="3"  fill="#8B5CF6" />
        <rect x="30" y="0"  width="5"  height="2"  fill="#A78BFA" />
        {/* Right lobe */}
        <rect x="38" y="3"  width="10" height="4"  fill="#6D28D9" />
        <rect x="40" y="1"  width="7"  height="3"  fill="#7C3AED" />
        <rect x="42" y="0"  width="4"  height="2"  fill="#8B5CF6" />
        {/* === Inner dark detail patches (volume/depth) === */}
        <rect x="10" y="8"  width="6"  height="3"  fill="#4C1D95" />
        <rect x="20" y="7"  width="8"  height="4"  fill="#4C1D95" />
        <rect x="32" y="8"  width="6"  height="3"  fill="#3B0764" />
        <rect x="40" y="9"  width="5"  height="3"  fill="#4C1D95" />
        {/* === Highlight rim pixels on top of lobes === */}
        <rect x="8"  y="0"  width="2"  height="1"  fill="#DDD6FE" />
        <rect x="18" y="0"  width="2"  height="1"  fill="#DDD6FE" />
        <rect x="30" y="0"  width="2"  height="1"  fill="#C4B5FD" />
      </svg>
    </div>
  );
}

/**
 * Medium cloud — slightly smaller, rounder silhouette.
 */
function MedCloud({ top, left, animCls, animDelay, opacity = 0.75, scale = 1 }) {
  const w = Math.round(165 * scale);
  const h = Math.round(49 * scale);
  return (
    <div
      className={`${animCls} absolute`}
      style={{ top, left, opacity, animationDelay: animDelay }}
    >
      {/* viewBox 38×11, rendered at 5× */}
      <svg width={w} height={h} viewBox="0 0 38 11" className="pixel-art" style={{ display: 'block' }}>
        {/* Base */}
        <rect x="0"  y="8"  width="38" height="3"  fill="#3B0764" />
        {/* Body */}
        <rect x="2"  y="5"  width="34" height="5"  fill="#5B21B6" />
        <rect x="5"  y="3"  width="28" height="4"  fill="#6D28D9" />
        {/* Lobes */}
        <rect x="4"  y="1"  width="9"  height="4"  fill="#7C3AED" />
        <rect x="6"  y="0"  width="6"  height="2"  fill="#8B5CF6" />
        <rect x="15" y="0"  width="10" height="4"  fill="#8B5CF6" />
        <rect x="17" y="0"  width="6"  height="2"  fill="#A78BFA" />
        <rect x="27" y="1"  width="8"  height="4"  fill="#7C3AED" />
        <rect x="29" y="0"  width="5"  height="2"  fill="#8B5CF6" />
        {/* Inner dark */}
        <rect x="8"  y="6"  width="5"  height="2"  fill="#4C1D95" />
        <rect x="18" y="5"  width="6"  height="3"  fill="#4C1D95" />
        <rect x="28" y="6"  width="5"  height="2"  fill="#3B0764" />
        {/* Highlights */}
        <rect x="7"  y="0"  width="2"  height="1"  fill="#DDD6FE" />
        <rect x="18" y="0"  width="2"  height="1"  fill="#C4B5FD" />
      </svg>
    </div>
  );
}

/**
 * Small wispy cloud — thin horizontal streak for far-distance depth.
 */
function SmallCloud({ top, left, animCls, animDelay, opacity = 0.60, scale = 1 }) {
  const w = Math.round(113 * scale);
  const h = Math.round(26 * scale);
  return (
    <div
      className={`${animCls} absolute`}
      style={{ top, left, opacity, animationDelay: animDelay }}
    >
      {/* viewBox 26×6 */}
      <svg width={w} height={h} viewBox="0 0 26 6" className="pixel-art" style={{ display: 'block' }}>
        <rect x="0"  y="4"  width="26" height="2"  fill="#4C1D95" />
        <rect x="2"  y="2"  width="22" height="3"  fill="#5B21B6" />
        <rect x="4"  y="1"  width="8"  height="2"  fill="#6D28D9" />
        <rect x="13" y="0"  width="9"  height="2"  fill="#6D28D9" />
        <rect x="6"  y="0"  width="4"  height="1"  fill="#8B5CF6" />
        <rect x="15" y="0"  width="3"  height="1"  fill="#A78BFA" />
      </svg>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function PixelSky() {
  return (
    <div
      id="pixel-sky-layer"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* ── Strategically placed, restrained pixel-art clouds (uncluttered, outer/background areas) ── */}
      <SmallCloud top="4%"  left="0" animCls="cloud-drift-ultra-slow" animDelay="-15s"  scale={0.85} opacity={0.35} />
      <MedCloud   top="24%" left="0" animCls="cloud-drift-slow"       animDelay="-75s"  scale={0.88} opacity={0.38} />
      <BigCloud   top="66%" left="0" animCls="cloud-drift-med"        animDelay="-110s" scale={0.82} opacity={0.38} />
      <SmallCloud top="91%" left="0" animCls="cloud-drift-ultra-slow" animDelay="-40s"  scale={0.80} opacity={0.32} />

      {/* ── Warm gold diamond sparkles (most common in reference) ── */}
      <PixelSparkle top="6%"  left="8%"  size={13} color="#FDE68A" delay="-0.4s"  cls="star-twinkle" />
      <PixelSparkle top="12%" left="52%" size={11} color="#FBBF24" delay="-2.1s"  cls="star-twinkle-slow" />
      <PixelSparkle top="22%" left="30%" size={9}  color="#FDE68A" delay="-3.5s"  cls="star-twinkle" />
      <PixelSparkle top="31%" left="78%" size={13} color="#FBBF24" delay="-1.2s"  cls="star-twinkle-slow" />
      <PixelSparkle top="42%" left="16%" size={11} color="#FDE68A" delay="-4.0s"  cls="star-twinkle" />
      <PixelSparkle top="50%" left="68%" size={9}  color="#FBBF24" delay="-0.8s"  cls="star-twinkle-fast" />
      <PixelSparkle top="61%" left="42%" size={13} color="#FDE68A" delay="-2.6s"  cls="star-twinkle" />
      <PixelSparkle top="73%" left="88%" size={11} color="#FBBF24" delay="-1.9s"  cls="star-twinkle-slow" />
      <PixelSparkle top="82%" left="24%" size={9}  color="#FDE68A" delay="-3.1s"  cls="star-twinkle" />
      <PixelSparkle top="91%" left="61%" size={13} color="#FBBF24" delay="-0.5s"  cls="star-twinkle-fast" />
      <PixelSparkle top="96%" left="5%"  size={11} color="#FDE68A" delay="-2.4s"  cls="star-twinkle-slow" />

      {/* ── Pink sparkles ── */}
      <PixelSparkle top="9%"  left="72%" size={9}  color="#F9A8D4" delay="-1.7s"  cls="star-twinkle-fast" />
      <PixelSparkle top="19%" left="14%" size={11} color="#F472B6" delay="-3.8s"  cls="star-twinkle" />
      <PixelSparkle top="38%" left="90%" size={9}  color="#F9A8D4" delay="-0.9s"  cls="star-twinkle-slow" />
      <PixelSparkle top="57%" left="34%" size={11} color="#F472B6" delay="-2.9s"  cls="star-twinkle" />
      <PixelSparkle top="77%" left="56%" size={9}  color="#F9A8D4" delay="-1.3s"  cls="star-twinkle-fast" />
      <PixelSparkle top="94%" left="82%" size={11} color="#F472B6" delay="-3.4s"  cls="star-twinkle-slow" />

      {/* ── Lavender sparkles ── */}
      <PixelSparkle top="15%" left="38%" size={9}  color="#C4B5FD" delay="-2.0s"  cls="star-twinkle" />
      <PixelSparkle top="28%" left="62%" size={11} color="#A78BFA" delay="-0.6s"  cls="star-twinkle-slow" />
      <PixelSparkle top="46%" left="6%"  size={9}  color="#C4B5FD" delay="-3.2s"  cls="star-twinkle-fast" />
      <PixelSparkle top="68%" left="80%" size={11} color="#A78BFA" delay="-1.5s"  cls="star-twinkle" />
      <PixelSparkle top="85%" left="45%" size={9}  color="#C4B5FD" delay="-2.7s"  cls="star-twinkle-slow" />

      {/* ── Small plus (+) stars scattered throughout ── */}
      <PixelPlus top="3%"  left="22%" size={7}  color="#FDE68A" delay="-1.1s"  cls="star-twinkle-fast" />
      <PixelPlus top="10%" left="85%" size={5}  color="#F9A8D4" delay="-2.5s"  cls="star-twinkle" />
      <PixelPlus top="17%" left="46%" size={7}  color="#FDE68A" delay="-0.3s"  cls="star-twinkle-slow" />
      <PixelPlus top="24%" left="4%"  size={5}  color="#C4B5FD" delay="-3.6s"  cls="star-twinkle" />
      <PixelPlus top="33%" left="66%" size={7}  color="#FBBF24" delay="-1.8s"  cls="star-twinkle-fast" />
      <PixelPlus top="40%" left="28%" size={5}  color="#F9A8D4" delay="-4.2s"  cls="star-twinkle-slow" />
      <PixelPlus top="49%" left="92%" size={7}  color="#FDE68A" delay="-0.7s"  cls="star-twinkle" />
      <PixelPlus top="55%" left="12%" size={5}  color="#A78BFA" delay="-2.3s"  cls="star-twinkle-fast" />
      <PixelPlus top="64%" left="58%" size={7}  color="#FBBF24" delay="-1.0s"  cls="star-twinkle-slow" />
      <PixelPlus top="70%" left="20%" size={5}  color="#F9A8D4" delay="-3.0s"  cls="star-twinkle" />
      <PixelPlus top="79%" left="74%" size={7}  color="#FDE68A" delay="-1.6s"  cls="star-twinkle-fast" />
      <PixelPlus top="87%" left="38%" size={5}  color="#C4B5FD" delay="-2.8s"  cls="star-twinkle-slow" />
      <PixelPlus top="93%" left="92%" size={7}  color="#FBBF24" delay="-0.4s"  cls="star-twinkle" />

      {/* ── Tiny dot glints (1–2px white/cream) ── */}
      <PixelDot top="2%"  left="58%" size={2} color="#FFF5E0" delay="-1.4s"  cls="star-twinkle-fast" />
      <PixelDot top="7%"  left="94%" size={2} color="#FFFFFF" delay="-2.9s"  cls="star-twinkle" />
      <PixelDot top="14%" left="28%" size={3} color="#FFF5E0" delay="-0.6s"  cls="star-twinkle-slow" />
      <PixelDot top="21%" left="76%" size={2} color="#FFFFFF" delay="-3.7s"  cls="star-twinkle" />
      <PixelDot top="29%" left="10%" size={2} color="#FFF5E0" delay="-1.1s"  cls="star-twinkle-fast" />
      <PixelDot top="36%" left="84%" size={3} color="#FFFFFF" delay="-2.4s"  cls="star-twinkle-slow" />
      <PixelDot top="44%" left="50%" size={2} color="#FFF5E0" delay="-0.2s"  cls="star-twinkle" />
      <PixelDot top="52%" left="2%"  size={3} color="#FFFFFF" delay="-3.3s"  cls="star-twinkle-fast" />
      <PixelDot top="59%" left="72%" size={2} color="#FFF5E0" delay="-1.8s"  cls="star-twinkle-slow" />
      <PixelDot top="66%" left="36%" size={2} color="#FFFFFF" delay="-0.9s"  cls="star-twinkle" />
      <PixelDot top="74%" left="96%" size={3} color="#FFF5E0" delay="-2.1s"  cls="star-twinkle-fast" />
      <PixelDot top="80%" left="14%" size={2} color="#FFFFFF" delay="-3.5s"  cls="star-twinkle-slow" />
      <PixelDot top="89%" left="52%" size={2} color="#FFF5E0" delay="-0.5s"  cls="star-twinkle" />
      <PixelDot top="95%" left="30%" size={3} color="#FFFFFF" delay="-2.6s"  cls="star-twinkle-fast" />
    </div>
  );
}
