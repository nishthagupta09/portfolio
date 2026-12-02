import { useState, useRef, useEffect, useCallback, useId } from 'react';
import { useAtmosphere } from '../../context/AtmosphereContext';

/* ── Mechanical click synthesizer ──────────────────────────────────────── */
function playClick(turnOn) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime;

    // Noise burst (friction / contact)
    const bufSz = Math.floor(ctx.sampleRate * 0.024);
    const buf = ctx.createBuffer(1, bufSz, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < bufSz; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.0028));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const nf = ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = turnOn ? 1900 : 1250;
    nf.Q.value = 2.6;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.38, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.026);
    noise.connect(nf); nf.connect(ng); ng.connect(ctx.destination);
    noise.start(t);

    // Mechanical snap transient
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(turnOn ? 1150 : 760, t);
    osc.frequency.exponentialRampToValueAtTime(75, t + 0.02);
    og.gain.setValueAtTime(0.42, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.024);
    osc.connect(og); og.connect(ctx.destination);
    osc.start(t); osc.stop(t + 0.032);
  } catch { /* ignore audio failure */ }
}

/* ── Random safe position (within visible viewport, away from borders) ──── */
function randomSwitchPos() {
  // top: 22%–68%, left: 18%–74% — comfortably discovered on mobile and desktop
  const top = (22 + Math.random() * 46).toFixed(1);
  const left = (18 + Math.random() * 56).toFixed(1);
  return { top: `${top}%`, left: `${left}%` };
}

/* ── Cute Pixel-Art Physical Wall Switch — Golden Amber (48 × 76px default, scalable) ── */
function PixelSwitch({ isOn, width = 48, height = 76, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const goldGlowId = `switchGoldGlow-${uid}`;
  const plateShadowId = `plateShadow-${uid}`;

  return (
    <svg
      viewBox="0 0 48 76"
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
      style={{
        imageRendering: 'pixelated',
        display: 'block',
        filter: 'drop-shadow(0 0 7px rgba(245, 158, 11, 0.5)) drop-shadow(0 0 14px rgba(250, 204, 21, 0.25))',
      }}
    >
      <defs>
        {/* Soft warm golden-amber LED & dot glow */}
        <filter id={goldGlowId} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Gentle plate shadow */}
        <filter id={plateShadowId} x="-20%" y="-15%" width="140%" height="135%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.75" />
        </filter>
      </defs>

      {/* Main switch plate — dark plum interior with bright golden-yellow border */}
      <rect
        x="2"
        y="2"
        width="44"
        height="72"
        rx="5"
        fill="#1B0A24"
        stroke="#FACC15"
        strokeWidth="2.2"
        filter={`url(#${plateShadowId})`}
      />
      {/* Outer luminous pale-yellow rim */}
      <rect x="2" y="2" width="44" height="72" rx="5" fill="none" stroke="#FEF08A" strokeWidth="0.9" strokeOpacity="0.85" />
      {/* Top inner bevel highlight */}
      <rect x="4" y="4" width="40" height="2" rx="1" fill="#FEF08A" opacity="0.7" />
      {/* Left bevel highlight */}
      <rect x="4" y="6" width="1.5" height="64" fill="#F59E0B" opacity="0.35" />

      {/* 4 Corner screws — golden yellow with dark cross slots */}
      {/* Top Left */}
      <circle cx="8" cy="9" r="2.4" fill="#FACC15" stroke="#92400E" strokeWidth="0.7" />
      <line x1="6.7" y1="7.7" x2="9.3" y2="10.3" stroke="#1B0A24" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="9.3" y1="7.7" x2="6.7" y2="10.3" stroke="#1B0A24" strokeWidth="0.8" strokeLinecap="round" />

      {/* Top Right */}
      <circle cx="40" cy="9" r="2.4" fill="#FACC15" stroke="#92400E" strokeWidth="0.7" />
      <line x1="38.7" y1="7.7" x2="41.3" y2="10.3" stroke="#1B0A24" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="41.3" y1="7.7" x2="38.7" y2="10.3" stroke="#1B0A24" strokeWidth="0.8" strokeLinecap="round" />

      {/* Bottom Left */}
      <circle cx="8" cy="67" r="2.4" fill="#FACC15" stroke="#92400E" strokeWidth="0.7" />
      <line x1="6.7" y1="65.7" x2="9.3" y2="68.3" stroke="#1B0A24" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="9.3" y1="65.7" x2="6.7" y2="68.3" stroke="#1B0A24" strokeWidth="0.8" strokeLinecap="round" />

      {/* Bottom Right */}
      <circle cx="40" cy="67" r="2.4" fill="#FACC15" stroke="#92400E" strokeWidth="0.7" />
      <line x1="38.7" y1="65.7" x2="41.3" y2="68.3" stroke="#1B0A24" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="41.3" y1="65.7" x2="38.7" y2="68.3" stroke="#1B0A24" strokeWidth="0.8" strokeLinecap="round" />

      {/* Recessed Rocker Well / Frame */}
      <rect x="13" y="16" width="22" height="44" rx="3" fill="#10061B" stroke="#F59E0B" strokeWidth="1.2" />

      {/* Rocker Switch with visible mechanical tilt */}
      {isOn ? (
        // ON STATE: Upper half pressed in / lower half tilted out
        <>
          {/* Upper recessed portion */}
          <rect x="14" y="17" width="20" height="18" rx="2" fill="#14071E" />
          {/* Lower raised portion */}
          <rect x="14" y="35" width="20" height="24" rx="2" fill="#3A1D26" stroke="#FACC15" strokeWidth="0.8" />
          {/* Bevel line between halves */}
          <line x1="14" y1="35" x2="34" y2="35" stroke="#FACC15" strokeWidth="1" />
          {/* ON label */}
          <text x="24" y="29" textAnchor="middle" fontSize="6.5" fill="#FEF08A" fontWeight="bold" fontFamily="monospace" letterSpacing="0.5">ON</text>
          {/* Radiant golden-yellow LED */}
          <rect x="20" y="44" width="8" height="3" rx="1.5" fill="#FACC15" filter={`url(#${goldGlowId})`} />
          <rect x="21" y="44.5" width="6" height="2" rx="1" fill="#FEF9C3" />
        </>
      ) : (
        // OFF STATE: Upper half raised / lower half recessed
        <>
          {/* Upper raised portion */}
          <rect x="14" y="17" width="20" height="25" rx="2" fill="#3A1D26" stroke="#B45309" strokeWidth="0.8" />
          {/* Upper bevel highlight */}
          <rect x="15" y="18" width="18" height="2" rx="1" fill="#FEF08A" opacity="0.85" />
          {/* Lower recessed portion */}
          <rect x="14" y="42" width="20" height="17" rx="2" fill="#14071E" />
          {/* Bevel separation */}
          <line x1="14" y1="42" x2="34" y2="42" stroke="#0B0312" strokeWidth="1.2" />
          {/* Warm golden-yellow indicator dot */}
          <circle cx="24" cy="30" r="2.2" fill="#FACC15" filter={`url(#${goldGlowId})`} />
          <circle cx="24" cy="30" r="1.1" fill="#FEF9C3" />
          {/* OFF label */}
          <text x="24" y="53" textAnchor="middle" fontSize="6" fill="#FFFFFF" fontWeight="bold" fontFamily="monospace" letterSpacing="0.5">OFF</text>
        </>
      )}

      {/* Decorative tiny golden heart on bottom plate */}
      <path
        d="M24 64 C23 62.5 20.5 62.5 20.5 64.5 C20.5 66 24 68 24 68 C24 68 27.5 66 27.5 64.5 C27.5 62.5 25 62.5 24 64 Z"
        fill="#FACC15"
        opacity="0.95"
      />
    </svg>
  );
}

/* ── Main Component ────────────────────────────────────────────────────── */
export default function DarknessOverlay() {
  const { lightsOn, toggle, turnOnLights } = useAtmosphere();
  const overlayRef = useRef(null);
  const switchRef = useRef(null);
  const [pos, setPos] = useState(randomSwitchPos);
  const [isSwitchReady, setIsSwitchReady] = useState(() => !lightsOn);
  const [isHoveringSwitch, setIsHoveringSwitch] = useState(false);
  const prevLightsOnRef = useRef(lightsOn);

  /*
   * Coordinated Readiness Guard:
   * Prevents the old switch position from flashing when dimming the lights.
   * If prevLightsOnRef is true while lightsOn is false, a transition to darkness
   * has just started: the switch is immediately hidden and only mounts after
   * the 750ms timeout completes and prevLightsOnRef is reset to false.
   */
  const canShowSwitch = !lightsOn && isSwitchReady && !prevLightsOnRef.current;

  useEffect(() => {
    if (prevLightsOnRef.current && !lightsOn) {
      // Lit -> Dark transition: immediately hide switch and spotlight
      setIsSwitchReady(false);
      setIsHoveringSwitch(false);
      if (overlayRef.current) {
        overlayRef.current.style.setProperty('--spot-x', '-9999px');
        overlayRef.current.style.setProperty('--spot-y', '-9999px');
      }

      const timer = setTimeout(() => {
        setPos(randomSwitchPos());
        prevLightsOnRef.current = false;
        setIsSwitchReady(true);
      }, 750);

      return () => clearTimeout(timer);
    }

    prevLightsOnRef.current = lightsOn;
  }, [lightsOn]);

  /* Track cursor/touch movement to update CSS spotlight variables */
  const onPointerMove = useCallback((e) => {
    const x = e.clientX ?? (e.touches?.[0]?.clientX);
    const y = e.clientY ?? (e.touches?.[0]?.clientY);
    if (x == null || y == null) return;

    if (overlayRef.current) {
      overlayRef.current.style.setProperty('--spot-x', `${x}px`);
      overlayRef.current.style.setProperty('--spot-y', `${y}px`);
    }

    // Check if cursor currently overlaps switch for hover state & star cursor glow
    if (switchRef.current && canShowSwitch) {
      const rect = switchRef.current.getBoundingClientRect();
      const pad = 20;
      const over = (
        x >= rect.left - pad &&
        x <= rect.right + pad &&
        y >= rect.top - pad &&
        y <= rect.bottom + pad
      );
      setIsHoveringSwitch(over);
      if (overlayRef.current) {
        overlayRef.current.dataset.hoveringSwitch = over ? 'true' : 'false';
        overlayRef.current.style.cursor = over ? 'pointer' : 'default';
      }
    }
  }, [canShowSwitch]);

  useEffect(() => {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
    };
  }, [onPointerMove]);

  /* Click or tap handler on the darkness overlay */
  const handleInteraction = useCallback((e) => {
    if (!canShowSwitch) return;
    const clientX = e.clientX ?? (e.changedTouches?.[0]?.clientX);
    const clientY = e.clientY ?? (e.changedTouches?.[0]?.clientY);
    if (clientX == null || clientY == null) return;

    // Check if interaction landed on the illuminated switch
    if (switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect();
      const pad = 24;
      if (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      ) {
        playClick(true);
        if (turnOnLights) {
          turnOnLights();
        } else {
          toggle();
        }
      }
    }
  }, [canShowSwitch, turnOnLights, toggle]);

  /* Keyboard toggle fallback */
  const handleKeyToggle = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      playClick(true);
      if (turnOnLights) {
        turnOnLights();
      } else {
        toggle();
      }
    }
  }, [turnOnLights, toggle]);

  return (
    <>
      {/*
        Switch Anchor:
        Positioned at z-40 fixed in viewport (underneath the z-50 darkness overlay).
        Only rendered when lights are OFF AND darkness transition is complete (canShowSwitch).
        Because the darkness overlay is 100% opaque black #020006 outside the spotlight,
        no part of this switch is visible until the spotlight circle physically overlaps it.
      */}
      {canShowSwitch && (
        <div
          ref={switchRef}
          id="spotlight-switch-anchor"
          className="fixed z-40 -translate-x-1/2 -translate-y-1/2 select-none"
          style={{ top: pos.top, left: pos.left }}
        >
          <button
            type="button"
            role="switch"
            aria-checked={false}
            aria-label="Turn on studio lights"
            onClick={() => {
              playClick(true);
              if (turnOnLights) turnOnLights();
              else toggle();
            }}
            onKeyDown={handleKeyToggle}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm block cursor-pointer select-none"
            style={{ background: 'transparent', border: 'none', padding: 0 }}
          >
            <PixelSwitch isOn={false} width={48} height={76} />
          </button>
        </div>
      )}

      {/*
        Full-Screen Darkness Overlay:
        Sits at z-50 fixed in viewport.
        Uses radial-gradient spotlight to cut a clean transparent window around cursor.
        Clicks on illuminated switch region are captured and turn lights ON with music.
      */}
      <div
        ref={overlayRef}
        id="studio-darkness-overlay"
        className={`fixed inset-0 z-50 overflow-hidden ${isHoveringSwitch ? 'cursor-pointer' : 'cursor-default'}`}
        aria-hidden={lightsOn}
        onClick={handleInteraction}
        onTouchEnd={handleInteraction}
        data-hovering-switch={isHoveringSwitch ? 'true' : 'false'}
        style={{
          opacity: lightsOn ? 0 : 1,
          visibility: lightsOn ? 'hidden' : 'visible',
          pointerEvents: lightsOn ? 'none' : 'auto',
          transition: 'opacity 700ms ease-out, visibility 700ms ease-out',
        }}
      />

      {/*
        Switch-Discovery Corner Instruction Hint:
        Visible while the studio is dark. Features a non-clickable miniature
        illustration of the redesigned retro arcade switch, inviting the user
        to find the real switch using their star spotlight.
      */}
      {canShowSwitch && (
        <aside
          id="switch-discovery-hint"
          aria-label="Switch discovery instruction"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] pointer-events-none select-none max-w-[calc(100vw-2rem)] flex items-center gap-3.5 sm:gap-4 px-4 py-3 sm:px-5 sm:py-3.5 rounded-md bg-[#140A2B]/94 border-2 border-[#F472B6]/55 backdrop-blur-md shadow-[0_0_26px_rgba(244,114,182,0.28),0_10px_28px_rgba(0,0,0,0.65)] animate-fade-in transition-opacity duration-500"
        >
          {/* Miniature switch illustration matching the physical Golden Amber switch */}
          <div className="shrink-0 p-1.5 sm:p-2 rounded-sm bg-[#0C051C] border border-[#F59E0B]/45 shadow-[0_0_12px_rgba(245,158,11,0.3)] flex items-center justify-center">
            <PixelSwitch isOn={false} width={30} height={48} className="w-[30px] h-[48px] sm:w-[34px] sm:h-[54px]" />
          </div>

          {/* Instruction text */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-pink animate-pulse shadow-[0_0_8px_#F472B6] shrink-0" />
              <span className="font-label text-[13px] sm:text-[15px] font-bold text-[#F472B6] tracking-wider uppercase leading-tight">
                LOOK FOR THE SWITCH
              </span>
            </div>
            <p className="font-body text-[12px] sm:text-[13.5px] text-[#EDE9FE] leading-snug">
              Find it using the cursor light!
            </p>
          </div>
        </aside>
      )}
    </>
  );
}
