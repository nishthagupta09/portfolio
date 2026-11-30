import { useEffect, useRef } from 'react';
import { useReducedMotion, useIsTouch } from '../../hooks/useUtils';

export default function GoldenStarCursor() {
  const prefersReduced = useReducedMotion();
  const isTouch = useIsTouch();
  const starRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (prefersReduced || isTouch) return;

    const starCursor = starRef.current;
    const dustCanvas = canvasRef.current;
    if (!starCursor || !dustCanvas) return;

    document.body.classList.add('star-cursor-active');
    const dCtx = dustCanvas.getContext('2d');
    let cw = (dustCanvas.width = window.innerWidth);
    let ch = (dustCanvas.height = window.innerHeight);

    const onResize = () => {
      cw = dustCanvas.width = window.innerWidth;
      ch = dustCanvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let targetX = -100, targetY = -100;
    let curX = -100, curY = -100;
    let isHovering = false;
    let starScale = 1;
    const particles = [];
    let rafId = null;

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      starCursor.style.opacity = '1';

      const hoveredEl = e.target.closest('a, button, [role="button"], [role="switch"], .project-card, .room-hotspot') ||
        (e.target.id === 'studio-darkness-overlay' && e.target.dataset.hoveringSwitch === 'true');
      isHovering = Boolean(hoveredEl);

      if (particles.length < 36 && Math.random() > 0.35) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6 + 0.25,
          life: 1,
          size: 1.5 + Math.random() * 1.8,
        });
      }
    };

    const onMouseLeave = () => {
      starCursor.style.opacity = '0';
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    function animateCursor() {
      curX += (targetX - curX) * 0.28;
      curY += (targetY - curY) * 0.28;
      const targetScale = isHovering ? 1.35 : 1;
      starScale += (targetScale - starScale) * 0.2;
      const rot = isHovering ? 22 : 0;

      starCursor.style.left = `${curX}px`;
      starCursor.style.top = `${curY}px`;
      starCursor.style.transform = `translate(-50%, -50%) scale(${starScale}) rotate(${rot}deg)`;

      dCtx.clearRect(0, 0, cw, ch);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.045;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        dCtx.fillStyle = `rgba(250, 204, 21, ${p.life * 0.75})`;
        dCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }

      rafId = requestAnimationFrame(animateCursor);
    }
    rafId = requestAnimationFrame(animateCursor);

    return () => {
      document.body.classList.remove('star-cursor-active');
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, isTouch]);

  if (prefersReduced || isTouch) return null;

  return (
    <>
      <div
        id="star-cursor"
        ref={starRef}
        className="star-cursor-el fixed top-0 left-0 w-6 h-6 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-state-change"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 16 16"
          className="w-full h-full pixel-art"
          style={{
            filter: 'drop-shadow(0 0 7px rgba(250, 204, 21, 0.95))',
            shapeRendering: 'crispEdges',
          }}
        >
          {/* Outline (#854D0E) */}
          <g fill="#854D0E">
            <rect x="7" y="1" width="2" height="1" />
            <rect x="6" y="2" width="1" height="1" />
            <rect x="9" y="2" width="1" height="1" />
            <rect x="6" y="3" width="1" height="1" />
            <rect x="9" y="3" width="1" height="1" />
            <rect x="5" y="4" width="1" height="1" />
            <rect x="10" y="4" width="1" height="1" />
            <rect x="1" y="5" width="4" height="1" />
            <rect x="11" y="5" width="4" height="1" />
            <rect x="1" y="6" width="1" height="1" />
            <rect x="14" y="6" width="1" height="1" />
            <rect x="2" y="7" width="1" height="1" />
            <rect x="13" y="7" width="1" height="1" />
            <rect x="3" y="8" width="1" height="1" />
            <rect x="12" y="8" width="1" height="1" />
            <rect x="4" y="9" width="1" height="1" />
            <rect x="11" y="9" width="1" height="1" />
            <rect x="4" y="10" width="1" height="1" />
            <rect x="7" y="10" width="2" height="1" />
            <rect x="11" y="10" width="1" height="1" />
            <rect x="3" y="11" width="1" height="1" />
            <rect x="6" y="11" width="1" height="1" />
            <rect x="9" y="11" width="1" height="1" />
            <rect x="12" y="11" width="1" height="1" />
            <rect x="2" y="12" width="1" height="1" />
            <rect x="5" y="12" width="1" height="1" />
            <rect x="10" y="12" width="1" height="1" />
            <rect x="13" y="12" width="1" height="1" />
            <rect x="2" y="13" width="1" height="1" />
            <rect x="4" y="13" width="1" height="1" />
            <rect x="11" y="13" width="1" height="1" />
            <rect x="13" y="13" width="1" height="1" />
            <rect x="2" y="14" width="2" height="1" />
            <rect x="12" y="14" width="2" height="1" />
          </g>
          {/* Fill (#FACC15) */}
          <g fill="#FACC15">
            <rect x="7" y="4" width="2" height="1" />
            <rect x="6" y="5" width="5" height="1" />
            <rect x="5" y="6" width="9" height="1" />
            <rect x="3" y="7" width="10" height="1" />
            <rect x="4" y="8" width="8" height="1" />
            <rect x="5" y="9" width="6" height="1" />
            <rect x="5" y="10" width="2" height="1" />
            <rect x="9" y="10" width="2" height="1" />
            <rect x="4" y="11" width="2" height="1" />
            <rect x="10" y="11" width="2" height="1" />
            <rect x="3" y="12" width="2" height="1" />
            <rect x="11" y="12" width="2" height="1" />
            <rect x="3" y="13" width="1" height="1" />
            <rect x="12" y="13" width="1" height="1" />
          </g>
          {/* Highlight (#FEF08A) */}
          <g fill="#FEF08A">
            <rect x="7" y="2" width="2" height="1" />
            <rect x="7" y="3" width="2" height="1" />
            <rect x="6" y="4" width="1" height="1" />
            <rect x="9" y="4" width="1" height="1" />
            <rect x="5" y="5" width="1" height="1" />
            <rect x="2" y="6" width="3" height="1" />
          </g>
        </svg>
      </div>
      <canvas
        id="star-dust-canvas"
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-40"
        aria-hidden="true"
      />
    </>
  );
}
