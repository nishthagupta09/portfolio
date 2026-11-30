import { useEffect, useRef, useState, useCallback } from 'react';
import { useReducedMotion } from '../../hooks/useUtils';
import defaultContributionData from '../../data/githubContributions.json';

// ── Transform real GitHub contribution activity into 52-week 3D isometric blocks ──
function buildBlocksFromContributions(contribList) {
  const weeks = 52;
  const days = 7;
  const totalDaysNeeded = weeks * days; // 364
  const blocks = [];

  const list = Array.isArray(contribList) && contribList.length > 0 ? contribList : [];
  // Slice the most recent 364 days
  const slice = list.length >= totalDaysNeeded
    ? list.slice(list.length - totalDaysNeeded)
    : list;

  let totalCommits = 0;

  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < days; d++) {
      const idx = w * 7 + d;
      const item = slice[idx];
      let commits = 0;
      let level = 0;
      let dateStr = '';

      if (item) {
        commits = item.count || 0;
        level = typeof item.level === 'number' ? Math.min(4, Math.max(0, item.level)) : (commits > 0 ? 1 : 0);
        totalCommits += commits;

        if (item.date) {
          const parts = item.date.split('-');
          if (parts.length === 3) {
            const dt = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
            dateStr = dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
          } else {
            dateStr = item.date;
          }
        }
      }

      if (!dateStr) {
        dateStr = `Day ${idx + 1}`;
      }

      blocks.push({
        w,
        d,
        level,
        commits,
        dateStr,
        sx: 0,
        sy: 0,
        topSy: 0,
        zDepth: 0,
      });
    }
  }

  return { weeks, days, blocks, totalCommits };
}

const PALETTES = [
  { top: '#1E1538', left: '#140E26', right: '#0B0816' }, // 0: Midnight purple base
  { top: '#9D174D', left: '#831843', right: '#500724' }, // 1: Dark rose
  { top: '#DB2777', left: '#BE185D', right: '#831843' }, // 2: Rich pink
  { top: '#F472B6', left: '#EC4899', right: '#DB2777' }, // 3: Hot pink
  { top: '#F9A8D4', left: '#F472B6', right: '#EC4899' }, // 4: Bright luminous pink
];

const DEFAULT_YAW = -0.34;
const DEFAULT_PITCH = 0.62;
const DEFAULT_ZOOM = 1.0;

function project3D(px, py, pz, cosY, sinY, cosP, sinP, cx, cy, scale) {
  const x1 = px * cosY - pz * sinY;
  const z1 = px * sinY + pz * cosY;
  const y2 = py * cosP - z1 * sinP;
  const z2 = py * sinP + z1 * cosP;
  return {
    x: cx + x1 * scale,
    y: cy - y2 * scale,
    z: z2,
  };
}

function drawQuad(ctx, pts, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  ctx.lineTo(pts[1].x, pts[1].y);
  ctx.lineTo(pts[2].x, pts[2].y);
  ctx.lineTo(pts[3].x, pts[3].y);
  ctx.closePath();
  ctx.fill();
}

export default function CodingGarden() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [tooltip, setTooltip] = useState({ visible: false, text: '', x: 0, y: 0 });
  const [readout, setReadout] = useState('DRAG TO ROTATE 3D · HOVER BLOCKS TO INSPECT');
  const [totalCount, setTotalCount] = useState(() => defaultContributionData.totalContributions || 150);

  const initialParsed = useRef(buildBlocksFromContributions(defaultContributionData.contributions));

  const simRef = useRef({
    ...initialParsed.current,
    yaw: DEFAULT_YAW,
    pitch: DEFAULT_PITCH,
    zoom: DEFAULT_ZOOM,
    velYaw: 0,
    velPitch: 0,
    isDragging: false,
    dragMoved: false,
    lastPtrX: 0,
    lastPtrY: 0,
    hoveredBlock: null,
    inertiaRaf: null,
  });

  const drawGarden = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const s = simRef.current;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const cosY = Math.cos(s.yaw);
    const sinY = Math.sin(s.yaw);
    const cosP = Math.cos(s.pitch);
    const sinP = Math.sin(s.pitch);

    const scale = 14.2 * s.zoom;
    const cx = W * 0.5;
    const cy = H * 0.58;
    const half = 0.42;

    for (let i = 0; i < s.blocks.length; i++) {
      const b = s.blocks[i];
      const bx = (b.w - (s.weeks - 1) * 0.5) * 1.05;
      const bz = (b.d - (s.days - 1) * 0.5) * 1.05;
      const centerProj = project3D(bx, 0, bz, cosY, sinY, cosP, sinP, cx, cy, scale);
      b.zDepth = centerProj.z;
      b.sx = centerProj.x;
      b.sy = centerProj.y;
    }

    const sortedBlocks = [...s.blocks].sort((a, b) => a.zDepth - b.zDepth);

    const nxPlusX = { x: cosY, z: sinY * cosP };
    const nxPlusZ = { x: -sinY, z: cosY * cosP };

    for (let i = 0; i < sortedBlocks.length; i++) {
      const b = sortedBlocks[i];
      const isHov = b === s.hoveredBlock;
      const bx = (b.w - (s.weeks - 1) * 0.5) * 1.05;
      const bz = (b.d - (s.days - 1) * 0.5) * 1.05;
      const bh = 0.38 + b.level * 0.68 + (isHov ? 0.42 : 0);

      const p000 = project3D(bx - half, 0, bz - half, cosY, sinY, cosP, sinP, cx, cy, scale);
      const p100 = project3D(bx + half, 0, bz - half, cosY, sinY, cosP, sinP, cx, cy, scale);
      const p101 = project3D(bx + half, 0, bz + half, cosY, sinY, cosP, sinP, cx, cy, scale);
      const p001 = project3D(bx - half, 0, bz + half, cosY, sinY, cosP, sinP, cx, cy, scale);

      const p010 = project3D(bx - half, bh, bz - half, cosY, sinY, cosP, sinP, cx, cy, scale);
      const p110 = project3D(bx + half, bh, bz - half, cosY, sinY, cosP, sinP, cx, cy, scale);
      const p111 = project3D(bx + half, bh, bz + half, cosY, sinY, cosP, sinP, cx, cy, scale);
      const p011 = project3D(bx - half, bh, bz + half, cosY, sinY, cosP, sinP, cx, cy, scale);

      b.topSy = (p010.y + p111.y) * 0.5;

      const pal = PALETTES[b.level];
      const topColor = isHov ? '#FEF08A' : pal.top;
      const leftColor = isHov ? '#FACC15' : pal.left;
      const rightColor = isHov ? '#EAB308' : pal.right;

      if (nxPlusX.z > 0) {
        drawQuad(ctx, [p100, p101, p111, p110], nxPlusX.x >= 0 ? rightColor : leftColor);
      } else {
        drawQuad(ctx, [p001, p000, p010, p011], -nxPlusX.x >= 0 ? rightColor : leftColor);
      }

      if (nxPlusZ.z > 0) {
        drawQuad(ctx, [p001, p101, p111, p011], nxPlusZ.x >= 0 ? rightColor : leftColor);
      } else {
        drawQuad(ctx, [p100, p000, p010, p110], -nxPlusZ.x >= 0 ? rightColor : leftColor);
      }

      drawQuad(ctx, [p010, p110, p111, p011], topColor);
    }
  }, []);

  const stepInertia = useCallback(() => {
    const s = simRef.current;
    if (s.isDragging) {
      s.inertiaRaf = null;
      return;
    }
    if (Math.abs(s.velYaw) > 0.0004 || Math.abs(s.velPitch) > 0.0004) {
      s.yaw += s.velYaw;
      s.pitch = Math.max(0.22, Math.min(1.15, s.pitch + s.velPitch));
      s.velYaw *= 0.91;
      s.velPitch *= 0.91;
      drawGarden();
      s.inertiaRaf = requestAnimationFrame(stepInertia);
    } else {
      s.inertiaRaf = null;
    }
  }, [drawGarden]);

  const handleGardenHover = useCallback((clientX, clientY) => {
    const canvas = canvasRef.current;
    const s = simRef.current;
    if (!canvas || s.isDragging) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const mx = (clientX - rect.left) * scaleX;
    const my = (clientY - rect.top) * scaleY;

    let best = null;
    let bestDist = 16 * s.zoom;
    for (let i = s.blocks.length - 1; i >= 0; i--) {
      const b = s.blocks[i];
      const midY = (b.sy + b.topSy) * 0.5;
      const dist = Math.hypot(mx - b.sx, my - midY);
      if (dist < bestDist) {
        bestDist = dist;
        best = b;
        break;
      }
    }

    if (best !== s.hoveredBlock) {
      s.hoveredBlock = best;
      drawGarden();
    }

    if (best) {
      const label = `${best.commits} commit${best.commits === 1 ? '' : 's'} on ${best.dateStr}`;
      setReadout(label.toUpperCase());
      setTooltip({
        visible: true,
        text: label,
        x: best.sx / scaleX,
        y: Math.max(8, best.topSy / scaleY - 34),
      });
    } else {
      setTooltip(prev => (prev.visible ? { ...prev, visible: false } : prev));
    }
  }, [drawGarden]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    drawGarden();

    const onPointerDown = (e) => {
      const s = simRef.current;
      s.isDragging = true;
      s.dragMoved = false;
      s.velYaw = 0;
      s.velPitch = 0;
      s.lastPtrX = e.clientX;
      s.lastPtrY = e.clientY;
      s.hoveredBlock = null;
      setTooltip(prev => ({ ...prev, visible: false }));
      if (canvas.setPointerCapture) {
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e) => {
      const s = simRef.current;
      if (s.isDragging) {
        const dx = e.clientX - s.lastPtrX;
        const dy = e.clientY - s.lastPtrY;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) s.dragMoved = true;
        s.lastPtrX = e.clientX;
        s.lastPtrY = e.clientY;

        const dYaw = dx * 0.0085;
        const dPitch = dy * 0.0065;
        s.yaw += dYaw;
        s.pitch = Math.max(0.22, Math.min(1.15, s.pitch + dPitch));
        s.velYaw = dYaw;
        s.velPitch = dPitch;
        drawGarden();
      } else {
        handleGardenHover(e.clientX, e.clientY);
      }
    };

    const endGardenDrag = (e) => {
      const s = simRef.current;
      if (!s.isDragging) return;
      s.isDragging = false;
      if (e.pointerId !== undefined && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      if (!prefersReduced && !s.inertiaRaf) {
        s.inertiaRaf = requestAnimationFrame(stepInertia);
      }
      if (!s.dragMoved && e.clientX) {
        handleGardenHover(e.clientX, e.clientY);
      }
    };

    const onMouseLeave = () => {
      const s = simRef.current;
      if (!s.isDragging) {
        s.hoveredBlock = null;
        setTooltip(prev => ({ ...prev, visible: false }));
        drawGarden();
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      const s = simRef.current;
      s.zoom = Math.max(0.75, Math.min(1.4, s.zoom - e.deltaY * 0.0008));
      drawGarden();
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', endGardenDrag);
    canvas.addEventListener('pointercancel', endGardenDrag);
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    // Fetch live GitHub contributions for nishthagupta09
    let isMounted = true;
    async function fetchLiveContributions() {
      try {
        const res = await fetch('https://github-contributions-api.jogruber.de/v4/nishthagupta09?y=last');
        if (!res.ok) return;
        const data = await res.json();
        if (!isMounted || !data || !Array.isArray(data.contributions)) return;

        const parsed = buildBlocksFromContributions(data.contributions);
        const s = simRef.current;
        s.blocks = parsed.blocks;
        s.weeks = parsed.weeks;
        s.days = parsed.days;
        if (typeof data.total?.lastYear === 'number') {
          setTotalCount(data.total.lastYear);
        } else if (parsed.totalCommits > 0) {
          setTotalCount(parsed.totalCommits);
        }
        drawGarden();
      } catch {
        // Retain default bundled fallback data
      }
    }
    fetchLiveContributions();

    return () => {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', endGardenDrag);
      canvas.removeEventListener('pointercancel', endGardenDrag);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('wheel', onWheel);
      if (simRef.current.inertiaRaf) cancelAnimationFrame(simRef.current.inertiaRaf);
    };
  }, [drawGarden, handleGardenHover, stepInertia, prefersReduced]);

  const handleReset = () => {
    const s = simRef.current;
    s.yaw = DEFAULT_YAW;
    s.pitch = DEFAULT_PITCH;
    s.zoom = DEFAULT_ZOOM;
    s.velYaw = 0;
    s.velPitch = 0;
    s.hoveredBlock = null;
    setTooltip(prev => ({ ...prev, visible: false }));
    setReadout('DRAG TO ROTATE 3D · HOVER BLOCKS TO INSPECT');
    drawGarden();
  };

  return (
    <section id="garden" className="flex flex-col gap-gutter-lg scroll-mt-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-accent-pink uppercase" data-design-text-token="label-sm">
            SECTION 04 // DATA GARDEN
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">
            Coding Garden{' '}
            <svg className="inline-block w-6 h-6 pixel-art align-middle -mt-1" viewBox="0 0 12 12" aria-hidden="true">
              <rect x="5" y="5" width="2" height="6" fill="#EC4899" />
              <rect x="2" y="3" width="3" height="2" fill="#F472B6" />
              <rect x="7" y="2" width="3" height="2" fill="#F9A8D4" />
              <rect x="3" y="10" width="6" height="1" fill="#9D174D" />
            </svg>
          </h2>

        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container border border-accent-pink/50 font-label text-label-sm text-accent-pink uppercase tabular-nums">
            {totalCount.toLocaleString()} CONTRIBUTIONS THIS YEAR
          </span>
          <a
            href="https://github.com/nishthagupta09"
            target="_blank"
            rel="noopener noreferrer"
            className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container border border-outline font-label text-label-sm text-on-surface uppercase hover:border-primary transition-colors duration-state-change"
          >
            VIEW ON GITHUB ↗
          </a>
        </div>
      </header>

      {/* Large Contribution Panel with Subtle Dark Purple-to-Deep-Violet Gradient */}
      <div className="rounded bg-gradient-to-br from-[#1E113C] via-[#140C2C] to-[#0A0518] border border-[#3E2368] p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md shadow-[0_8px_32px_rgba(20,6,40,0.6)]">
        {/* Panel Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2.5 h-2.5 bg-accent-pink rounded-xs" />
            <span className="font-label text-label-sm text-on-surface uppercase" data-design-text-token="label-sm">
              INTERACTIVE ISOMETRIC GARDEN · 52 WEEKS · 364 DAYS
            </span>
          </div>
          <div className="flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant uppercase">
            <span>LESS</span>
            <span className="w-3 h-3 rounded-xs bg-surface-container-high border border-outline" />
            <span className="w-3 h-3 rounded-xs" style={{ background: '#831843' }} />
            <span className="w-3 h-3 rounded-xs" style={{ background: '#DB2777' }} />
            <span className="w-3 h-3 rounded-xs" style={{ background: '#F472B6' }} />
            <span className="w-3 h-3 rounded-xs" style={{ background: '#F9A8D4' }} />
            <span>MORE</span>
          </div>
        </div>

        {/* 3D Isometric Canvas Container */}
        <div ref={containerRef} className="relative rounded-sm bg-surface-container-low border border-outline-variant p-gutter-sm overflow-hidden">
          <div className="relative w-full">
            <canvas
              ref={canvasRef}
              id="garden-canvas"
              width={980}
              height={340}
              className="w-full h-auto block touch-none select-none cursor-grab active:cursor-grabbing"
              aria-label="Interactive 3D isometric GitHub contribution data garden. Click and drag to rotate, mouse wheel to zoom."
            />

            {/* Hover Tooltip */}
            <div
              id="garden-tooltip"
              className={`absolute pointer-events-none z-30 px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-high border border-outline font-label text-label-sm text-on-surface shadow-pixel -translate-x-1/2 transition-opacity duration-150 ${tooltip.visible ? 'opacity-100' : 'opacity-0 hidden'
                }`}
              style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
            >
              <span id="garden-tooltip-text">{tooltip.text}</span>
            </div>
          </div>
        </div>

        {/* Panel Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs border-t border-outline-variant">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            <span id="garden-selected-readout" className="font-label text-label-sm text-on-surface-variant uppercase">
              {readout}
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              id="garden-reset-btn"
              type="button"
              onClick={handleReset}
              className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-high border border-outline font-label text-label-sm text-on-surface-variant hover:text-on-surface hover:border-primary uppercase transition-colors duration-state-change"
            >
              RESET ROTATION ↺
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
