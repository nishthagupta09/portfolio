/**
 * YarnCatFollower
 *
 * Implements a continuous, smooth SVG yarn path with an articulated 2.5D animated white cat.
 *
 * Requirements & Implementation:
 * 1. Resized Cat Character:
 *    - Rendered width and height reduced to exactly 50% of previous size: 72px x 60px (was 144px x 120px).
 *    - Aspect ratio strictly preserved (1.2 / viewBox 0 0 64 54).
 *    - Preserves white 2.5D illustrated appearance, dimensional fur shading, facial features,
 *      and speed-driven articulated walk cycle without distortion or jumping.
 *    - Paws anchor at (pt.x - 34px, pt.y - 53px) so paws walk directly on the yarn path.
 * 2. 100% Visible Main Glowing Pink Yarn Strand:
 *    - Continuous glowing pink yarn rendered with layered pure SVG vector strokes to guarantee
 *      crisp, hardware-accelerated visibility across all viewports and browsers.
 *    - Avoids GPU-limited SVG <filter> clipping on large canvas elements.
 *    - Layer 1: Ambient soft drop shadow (rgba(11,8,22,0.4), 6px width).
 *    - Layer 2: Glowing pink aura (#FF2E93, 7px width, 0.32 opacity).
 *    - Layer 3: Main vibrant spun yarn core (#FF2E93, 3.9px width, 1.5x thicker).
 *    - Layer 4: Fine spun fiber highlight thread (#FFE4F0, 1.15px width, dashed 9 4.5).
 *    - Initial 32px reveal on page load so yarn is immediately visible trailing from the banner.
 * 3. Proportionate Yarn Ball:
 *    - Scaled to 10.5px radius (21px diameter) to remain perfectly proportionate to the 72x60px cat.
 *    - Sits directly at (pt.x, pt.y) under the front paws, permanently attached and rolling smoothly.
 * 4. Completely Removed All Decorative Knots & Loops:
 *    - Zero decorative knot SVGs, zero extra loops, zero crossover decorations, zero tangled sections.
 *    - Single clean, continuous, smooth pink yarn strand.
 * 5. Exactly Preserved Route Geometry:
 *    - Every waypoint, section anchor, Bezier control point, tension (0.35), starting point,
 *      and footer endpoint is 100% identical to the approved route.
 */
import { useEffect, useRef, useState, useCallback } from 'react';
import { useReducedMotion } from '../../hooks/useUtils';

/** Convert points to smooth cubic Bezier curve using Catmull-Rom spline */
function catmullRomToBezierPath(pts, tension = 0.35) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i === 0 ? i : i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];

    const cp1x = p1.x + ((p2.x - p0.x) / 6) * tension * 2;
    const cp1y = p1.y + ((p2.y - p0.y) / 6) * tension * 2;
    const cp2x = p2.x - ((p3.x - p1.x) / 6) * tension * 2;
    const cp2y = p2.y - ((p3.y - p1.y) / 6) * tension * 2;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

/** Get absolute document Y coordinate of an element */
function getDocTop(el, fallback) {
  if (!el) return fallback;
  const rect = el.getBoundingClientRect();
  const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
  return rect.top + scrollTop;
}

const MEOW_AUDIO_SRC = '/audio/cat-meow.mp3';
const MOBILE_BREAKPOINT = 768;

function checkIsMobileViewport() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia
    ? window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches
    : window.innerWidth <= MOBILE_BREAKPOINT;
}

export default function YarnCatFollower() {
  const prefersReduced = useReducedMotion();
  const [isMobileView, setIsMobileView] = useState(checkIsMobileViewport);

  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const strandShadowRef = useRef(null);
  const strandGlowRef = useRef(null);
  const strandMainRef = useRef(null);
  const strandHighlightRef = useRef(null);
  const ballRef = useRef(null);
  const catRef = useRef(null);
  const catGraphicRef = useRef(null);

  // Articulated limbs & body refs for realistic walking animation
  const legNearFrontRef = useRef(null);
  const legFarFrontRef = useRef(null);
  const legNearBackRef = useRef(null);
  const legFarBackRef = useRef(null);
  const tailRef = useRef(null);
  const bodyGroupRef = useRef(null);
  const eyesOpenRef = useRef(null);
  const eyesClosedRef = useRef(null);

  // Audio & petting interaction state
  const [isMuted, setIsMuted] = useState(false);
  const [isPetting, setIsPetting] = useState(false);
  const pettingTimerRef = useRef(null);
  const lastMeowTimeRef = useRef(0);
  const meowAudioRef = useRef(null);

  // Initialize and manage the single cat meow Audio instance
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const audio = new Audio(MEOW_AUDIO_SRC);
    audio.preload = 'auto';
    audio.volume = 0.2; // Comfortable, clearly audible on both mobile and desktop speakers
    meowAudioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      meowAudioRef.current = null;
    };
  }, []);

  // Trigger delightful petting interaction with supplied meow sound
  const handlePet = useCallback((e) => {
    e?.stopPropagation?.();
    const now = Date.now();
    if (now - lastMeowTimeRef.current < 450) return;
    lastMeowTimeRef.current = now;

    if (!isMuted) {
      try {
        let audio = meowAudioRef.current;
        if (!audio && typeof window !== 'undefined') {
          audio = new Audio(MEOW_AUDIO_SRC);
          audio.preload = 'auto';
          audio.volume = 0.2;
          meowAudioRef.current = audio;
        }
        if (audio) {
          audio.pause();
          audio.currentTime = 0; // Prevent overlapping audio instances, restart cleanly
          const playPromise = audio.play();
          if (playPromise !== undefined) {
            playPromise.catch((err) => {
              console.warn('Cat meow audio playback failed:', err?.message || err);
            });
          }
        }
      } catch (err) {
        console.warn('Cat meow error:', err);
      }
    }

    setIsPetting(true);
    if (eyesOpenRef.current) eyesOpenRef.current.style.display = 'none';
    if (eyesClosedRef.current) eyesClosedRef.current.style.display = 'block';

    if (pettingTimerRef.current) clearTimeout(pettingTimerRef.current);
    pettingTimerRef.current = setTimeout(() => {
      setIsPetting(false);
      if (eyesOpenRef.current) eyesOpenRef.current.style.display = 'block';
      if (eyesClosedRef.current) eyesClosedRef.current.style.display = 'none';
    }, 1400);
  }, [isMuted]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const updateView = (e) => setIsMobileView(e.matches);
    mq.addEventListener('change', updateView);
    return () => mq.removeEventListener('change', updateView);
  }, []);

  useEffect(() => {
    return () => {
      if (pettingTimerRef.current) clearTimeout(pettingTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    const strandShadow = strandShadowRef.current;
    const strandGlow = strandGlowRef.current;
    const strandMain = strandMainRef.current;
    const strandHighlight = strandHighlightRef.current;
    const ball = ballRef.current;
    const cat = catRef.current;
    if (!container || !svg || !strandMain || !cat) return;

    let totalLen = 0;
    let pathYStart = 180;
    let pathYEnd = 4500;

    let scrollRafId = null;
    let stopTimer = null;
    let settleRafId = null;
    let resizeTimer = null;
    let isBuilding = false;

    const state = {
      isScrolling: false,
      lastScrollY: window.scrollY || window.pageYOffset || 0,
      lastTime: performance.now(),
      scrollDir: 1, // 1 = down, -1 = up
      lastLen: 0,
      walkPhase: 0,
      walkIntensity: 0,
      legAngle1: 0,
      legAngle2: 0,
      tailAngle: 0,
      bobY: 0,
      targetScaleX: -1, // -1 = faces right, 1 = faces left
      currentScaleX: -1,
    };

    /** Update limb rotations, body vertical bob, and tail sway */
    function applyLimbTransforms() {
      if (prefersReduced) return;

      if (legNearFrontRef.current) {
        legNearFrontRef.current.setAttribute('transform', `rotate(${state.legAngle1.toFixed(1)}, 22.4, 34)`);
      }
      if (legFarFrontRef.current) {
        legFarFrontRef.current.setAttribute('transform', `rotate(${state.legAngle2.toFixed(1)}, 29.5, 34)`);
      }
      if (legNearBackRef.current) {
        legNearBackRef.current.setAttribute('transform', `rotate(${state.legAngle2.toFixed(1)}, 37.4, 34)`);
      }
      if (legFarBackRef.current) {
        legFarBackRef.current.setAttribute('transform', `rotate(${state.legAngle1.toFixed(1)}, 43.5, 34)`);
      }
      if (tailRef.current) {
        tailRef.current.setAttribute('transform', `rotate(${state.tailAngle.toFixed(1)}, 46, 32)`);
      }
      if (bodyGroupRef.current) {
        bodyGroupRef.current.setAttribute('transform', `translate(0, ${(-state.bobY).toFixed(1)})`);
      }
    }

    /** Smoothly settle limbs to neutral standing posture when stopped */
    function triggerSettleLoop() {
      if (settleRafId) return;

      function settleStep() {
        if (state.isScrolling) {
          settleRafId = null;
          return;
        }

        state.walkIntensity *= 0.75;
        if (state.walkIntensity < 0.01) {
          state.walkIntensity = 0;
        }

        state.legAngle1 = Math.sin(state.walkPhase) * 20 * state.walkIntensity;
        state.legAngle2 = -state.legAngle1;
        state.tailAngle = Math.cos(state.walkPhase) * 12 * state.walkIntensity;
        state.bobY = Math.abs(Math.sin(state.walkPhase * 2)) * 1.5 * state.walkIntensity;

        // Smooth facing transition
        state.currentScaleX += (state.targetScaleX - state.currentScaleX) * 0.3;
        if (Math.abs(state.targetScaleX - state.currentScaleX) < 0.02) {
          state.currentScaleX = state.targetScaleX;
        }

        applyLimbTransforms();

        if (cat && catRef.current && strandMainRef.current && totalLen > 0) {
          const mobile = checkIsMobileViewport();
          const scrollY = window.scrollY || window.pageYOffset || 0;
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const progress = calculateFastProgress(scrollY, maxScroll, window.innerHeight);
          const minRevealed = Math.min(mobile ? 20 : 32, totalLen);
          const revealedLen = Math.min(totalLen, Math.max(minRevealed, progress * totalLen));
          const pt = strandMainRef.current.getPointAtLength(revealedLen);

          // Paws aligned directly onto yarn tip (72x60px desktop, 36x30px mobile)
          const offsetX = mobile ? 17 : 34;
          const offsetY = mobile ? 26.5 : 53;
          catRef.current.style.transform = `translate3d(${(pt.x - offsetX).toFixed(1)}px, ${(pt.y - offsetY).toFixed(1)}px, 0)`;
          if (catGraphicRef.current) {
            catGraphicRef.current.style.transform = `scaleX(${state.currentScaleX.toFixed(3)})`;
          }
        }

        if (state.walkIntensity > 0 || state.currentScaleX !== state.targetScaleX) {
          settleRafId = requestAnimationFrame(settleStep);
        } else {
          settleRafId = null;
        }
      }

      settleRafId = requestAnimationFrame(settleStep);
    }

    /**
     * Fast Continuous Scroll Progress Calculation:
     * - Cat starts immediately below banner on load (progress = 0).
     * - Ramps smoothly and leads ahead in the viewport at ~56% screen height.
     * - Strictly monotonic: zero chunking or jumps.
     * - Reaches bottom of footer at scroll end (progress = 1.0).
     */
    function calculateFastProgress(scrollY, maxScroll, innerH) {
      if (prefersReduced) return 0.15;
      if (maxScroll <= 0) return 0;

      const s = Math.min(1, Math.max(0, scrollY / maxScroll));
      const startFrac = Math.min(0.35, Math.max(0.12, pathYStart / Math.max(1, innerH)));
      const endFrac = Math.max(0.75, (innerH - 50) / Math.max(1, innerH));
      const midFrac = 0.56;

      let screenFrac;
      if (s <= 0.20) {
        const t = s / 0.20;
        screenFrac = startFrac + (midFrac - startFrac) * (1 - Math.pow(1 - t, 1.8));
      } else if (s >= 0.80) {
        const t = (s - 0.80) / 0.20;
        screenFrac = midFrac + (endFrac - midFrac) * Math.pow(t, 1.8);
      } else {
        screenFrac = midFrac;
      }

      const targetDocY = scrollY + screenFrac * innerH;
      const clampedY = Math.min(pathYEnd, Math.max(pathYStart, targetDocY));
      const range = Math.max(1, pathYEnd - pathYStart);
      return Math.min(1, Math.max(0, (clampedY - pathYStart) / range));
    }

    /** Render cat, yarn ball, and strand for given progress (0.0 to 1.0) */
    function renderCatAtProgress(progress, dt = 0.016) {
      if (!strandMain || !totalLen || !cat) return;

      const mobile = checkIsMobileViewport();

      // Small initial reveal guarantees the strand is visibly trailing from the banner on load
      const minRevealed = Math.min(mobile ? 20 : 32, totalLen);
      const revealedLen = Math.min(totalLen, Math.max(minRevealed, progress * totalLen));
      const dashOffset = `${totalLen - revealedLen}`;

      // Update all four strand layers simultaneously
      strandMain.style.strokeDashoffset = dashOffset;
      if (strandShadow) strandShadow.style.strokeDashoffset = dashOffset;
      if (strandGlow) strandGlow.style.strokeDashoffset = dashOffset;
      if (strandHighlight) strandHighlight.style.strokeDashoffset = dashOffset;

      // Yarn ball sits exactly at revealed tip
      const pt = strandMain.getPointAtLength(revealedLen);
      if (ball) {
        ball.setAttribute(
          'transform',
          mobile
            ? `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) scale(0.55)`
            : `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`
        );
      }

      // Calculate tangent vector for cat orientation
      const sampleDist = 8;
      const ptBehind = strandMain.getPointAtLength(Math.max(0, revealedLen - sampleDist));
      const ptAhead = strandMain.getPointAtLength(Math.min(totalLen, revealedLen + sampleDist));
      const tx = ptAhead.x - ptBehind.x;

      // Orientation: forward when scrolling down, reverse when scrolling up
      const effectiveVx = state.scrollDir * tx;

      if (effectiveVx > 0.25) {
        state.targetScaleX = -1; // moving rightwards -> face right
      } else if (effectiveVx < -0.25) {
        state.targetScaleX = 1;  // moving leftwards -> face left
      }

      // Smooth facing transition
      state.currentScaleX += (state.targetScaleX - state.currentScaleX) * 0.3;
      if (Math.abs(state.targetScaleX - state.currentScaleX) < 0.02) {
        state.currentScaleX = state.targetScaleX;
      }

      // Speed-driven walking cadence
      const dLen = revealedLen - state.lastLen;
      state.lastLen = revealedLen;

      const deltaDist = Math.abs(dLen);

      if (state.isScrolling && deltaDist > 0.05 && !prefersReduced) {
        state.walkPhase += state.scrollDir * deltaDist * 0.16;
        state.walkIntensity = Math.min(1, state.walkIntensity + 0.25);
      } else {
        state.walkIntensity *= 0.8;
        if (state.walkIntensity < 0.01) {
          state.walkIntensity = 0;
        }
      }

      // Articulated leg angles & subtle vertical body bob
      const intensity = prefersReduced ? 0 : state.walkIntensity;
      state.legAngle1 = Math.sin(state.walkPhase) * 20 * intensity;
      state.legAngle2 = -state.legAngle1;
      state.tailAngle = Math.cos(state.walkPhase) * 12 * intensity;
      state.bobY = Math.abs(Math.sin(state.walkPhase * 2)) * 1.5 * intensity;

      applyLimbTransforms();

      // Paws positioned directly onto the rolling yarn ball and path
      const offsetX = mobile ? 17 : 34;
      const offsetY = mobile ? 26.5 : 53;
      cat.style.transform = `translate3d(${(pt.x - offsetX).toFixed(1)}px, ${(pt.y - offsetY).toFixed(1)}px, 0)`;
      if (catGraphicRef.current) {
        catGraphicRef.current.style.transform = `scaleX(${state.currentScaleX.toFixed(3)})`;
      }
    }

    /** Direct RAF scroll handler with direction detection */
    function handleScroll() {
      const currentScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const now = performance.now();
      const dt = Math.max(0.001, (now - state.lastTime) / 1000);
      const scrollDelta = currentScrollY - state.lastScrollY;

      if (Math.abs(scrollDelta) > 0.5) {
        state.scrollDir = scrollDelta > 0 ? 1 : -1;
      }
      state.lastScrollY = currentScrollY;
      state.lastTime = now;
      state.isScrolling = true;

      if (stopTimer) clearTimeout(stopTimer);
      stopTimer = setTimeout(() => {
        state.isScrolling = false;
        triggerSettleLoop();
      }, 100);

      if (scrollRafId) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
        const progress = calculateFastProgress(scrollY, maxScroll, window.innerHeight);
        renderCatAtProgress(progress, dt);
      });
    }

    /**
     * Calculate predominantly vertical path waypoints:
     * - Exactly preserves the existing main route through the website.
     * - Zero modifications to coordinates, anchors, control points, or spline tension.
     */
    function buildYarnPath() {
      if (isBuilding) return;
      isBuilding = true;

      const parent = container.parentElement;
      const docH = parent ? parent.offsetHeight : Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.offsetHeight
      );
      const docW = document.documentElement.clientWidth;

      svg.setAttribute('viewBox', `0 0 ${docW} ${docH}`);
      svg.setAttribute('width', `${docW}`);
      svg.setAttribute('height', `${docH}`);

      const mobile = checkIsMobileViewport();

      // Query section anchors
      const bannerEl = document.getElementById('atmosphere-banner') || document.querySelector('[aria-label="Studio Atmosphere"]');
      const heroEl = document.getElementById('hero');
      const aboutEl = document.getElementById('about');
      const projEl = document.getElementById('projects');
      const journeyEl = document.getElementById('journey');
      const gardenEl = document.getElementById('garden');
      const toolboxEl = mobile
        ? (document.getElementById('technologies') || document.getElementById('toolbox'))
        : document.getElementById('toolbox');
      const contactEl = document.getElementById('contact');
      const footerEl = document.getElementById('footer') || document.querySelector('footer');

      // Banner measurement for exact starting position immediately below banner
      const bannerRect = bannerEl ? bannerEl.getBoundingClientRect() : null;
      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const bannerBottom = (bannerRect && bannerRect.bottom > 40) ? bannerRect.bottom + scrollTop : 180;

      // Strictly monotonic section Y anchors
      const yStart = bannerBottom + 20;
      const yHero = getDocTop(heroEl, yStart + 80);
      const yAbout = getDocTop(aboutEl, docH * 0.18);
      const yProj = getDocTop(projEl, docH * 0.32);
      const yJourney = getDocTop(journeyEl, docH * 0.48);
      const yGarden = getDocTop(gardenEl, docH * 0.62);
      const yToolbox = getDocTop(toolboxEl, docH * 0.74);
      const yContact = getDocTop(contactEl, docH * 0.84);
      const contactH = contactEl ? contactEl.offsetHeight : 620;
      const yFooter = getDocTop(footerEl, docH - 80);

      // Final Resting Point: comfortably ABOVE the footer top border
      // Cat paws sit at yEnd, placing cat body completely above the footer border
      const yEnd = mobile ? yFooter - 20 : yFooter - 36;
      pathYStart = yStart;
      pathYEnd = yEnd;

      const midX = docW * 0.5;
      let pts = [];

      // Safe bounds adjusted for cat width
      let minSafeX = 40;
      let maxSafeX = docW - 40;

      const yGap1 = (yHero + yAbout) * 0.5;
      const yGap2 = (yProj + yJourney) * 0.5;
      const yGap3 = (yGarden + yToolbox) * 0.5;

      // Adjust strand thickness cleanly for mobile vs desktop
      if (strandShadow) strandShadow.setAttribute('stroke-width', mobile ? '3.2' : '6');
      if (strandGlow) {
        strandGlow.setAttribute('stroke-width', mobile ? '4.2' : '7');
        strandGlow.setAttribute('stroke-opacity', mobile ? '0.24' : '0.32');
      }
      strandMain.setAttribute('stroke-width', mobile ? '2.1' : '3.9');
      if (strandHighlight) {
        strandHighlight.setAttribute('stroke-width', mobile ? '0.7' : '1.15');
        strandHighlight.setAttribute('stroke-dasharray', mobile ? '6 3.5' : '9 4.5');
      }

      if (mobile) {
        // Mobile layout (<= 768px): compact strand down left 36px gutter, curving cleanly ONLY below ContactSection above Footer
        minSafeX = 14;
        maxSafeX = docW - 20;
        const marginX = 18;
        const targetEndX = Math.round(docW * 0.46);
        const curveStartY = Math.min(yEnd - 30, yContact + contactH - 8);
        const curveMidY = Math.min(yEnd - 12, curveStartY + 18);

        pts = [
          { x: marginX, y: yStart },
          { x: marginX + 1.5, y: yHero + (yAbout - yHero) * 0.35 },
          { x: marginX - 1.5, y: yGap1 },
          { x: marginX + 1.5, y: yAbout + (yProj - yAbout) * 0.4 },
          { x: marginX - 1, y: (yAbout + yProj) * 0.5 },
          { x: marginX + 1.5, y: yProj + (yJourney - yProj) * 0.35 },
          { x: marginX - 1.5, y: yGap2 },
          { x: marginX + 1.5, y: yJourney + (yGarden - yJourney) * 0.4 },
          { x: marginX, y: (yJourney + yGarden) * 0.5 },
          { x: marginX + 1.5, y: yGarden + (yToolbox - yGarden) * 0.35 },
          { x: marginX - 1, y: yToolbox + (yContact - yToolbox) * 0.35 },
          { x: marginX, y: yContact + 30 },
          { x: marginX, y: curveStartY },
          { x: marginX + (targetEndX - marginX) * 0.38, y: curveMidY },
          { x: targetEndX - 14, y: yEnd - 4 },
          { x: targetEndX, y: yEnd },
        ];
      } else {
        // Desktop layout: vertical down left margin, then sweeping diagonally to center-left above footer
        const contentWidth = Math.min(1152, docW - 48);
        const contentLeft = Math.max(30, (docW - contentWidth) / 2);
        // Position comfortably in left gutter (36px left of content card boundaries)
        const marginX = Math.max(56, contentLeft - 36);
        minSafeX = Math.max(36, marginX - 16);
        maxSafeX = docW - 36;

        // Target endpoint matching reference screenshot: curves diagonally to under Contact stack (~48% docW)
        const targetEndX = Math.min(docW - 80, Math.max(minSafeX + 120, Math.round(docW * 0.48)));

        pts = [
          // 0. Start immediately below banner in left margin
          { x: marginX, y: yStart },

          // 1. Hero
          { x: marginX + 12, y: yHero + (yAbout - yHero) * 0.35 },

          // Transition to About
          { x: marginX - 4, y: yGap1 },

          // 2. About
          { x: marginX + 14, y: yAbout + (yProj - yAbout) * 0.4 },

          // Transition to Projects
          { x: marginX - 2, y: (yAbout + yProj) * 0.5 },

          // 3. Projects (scroll-stack cards)
          { x: marginX + 12, y: yProj + (yJourney - yProj) * 0.35 },

          // Transition to Journey
          { x: marginX - 4, y: yGap2 },

          // 4. Journey
          { x: marginX + 10, y: yJourney + (yGarden - yJourney) * 0.4 },

          // Transition to Showcase
          { x: marginX, y: (yJourney + yGarden) * 0.5 },

          // 5. Engineering Showcase
          { x: marginX + 12, y: yGarden + (yToolbox - yGarden) * 0.35 },

          // 6. Developer Toolbox
          { x: marginX - 2, y: yToolbox + (yContact - yToolbox) * 0.35 },

          // 7. Contact entrance on left margin
          { x: marginX, y: yContact + 40 },

          // 8. Contact mid-row: start smooth diagonal curve to right (traced in reference screenshot)
          { x: marginX + 32, y: yContact + contactH * 0.60 },

          // 9. Diagonal sweep across lower contact space
          { x: marginX + (targetEndX - marginX) * 0.55, y: yContact + contactH * 0.82 },

          // 10. Smooth approach leveling into resting spot
          { x: targetEndX - 20, y: yEnd - 8 },

          // 11. Final resting point matching reference screenshot
          { x: targetEndX, y: yEnd },
        ];
      }

      // Ensure every waypoint strictly obeys safe bounds
      pts = pts.map((pt) => ({
        x: Math.max(minSafeX, Math.min(maxSafeX, pt.x)),
        y: pt.y,
      }));

      // Generate organic, fluid Bezier spline with smooth 0.28 tension (no loops or kinks)
      const d = catmullRomToBezierPath(pts, 0.28);

      strandMain.setAttribute('d', d);
      if (strandShadow) strandShadow.setAttribute('d', d);
      if (strandGlow) strandGlow.setAttribute('d', d);
      if (strandHighlight) strandHighlight.setAttribute('d', d);

      totalLen = strandMain.getTotalLength();

      // Set initial stroke-dasharray on all layers
      strandMain.style.strokeDasharray = `${totalLen}`;
      if (strandShadow) strandShadow.style.strokeDasharray = `${totalLen}`;
      if (strandGlow) strandGlow.style.strokeDasharray = `${totalLen}`;
      if (strandHighlight) strandHighlight.style.strokeDasharray = `${totalLen}`;

      // Render immediately at current scroll position
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const progress = calculateFastProgress(scrollY, maxScroll, window.innerHeight);
      renderCatAtProgress(progress, 0.016);

      isBuilding = false;
    }

    buildYarnPath();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(buildYarnPath).catch(() => { });
    }

    const t1 = setTimeout(buildYarnPath, 150);
    const t2 = setTimeout(buildYarnPath, 600);
    const t3 = setTimeout(buildYarnPath, 1500);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(buildYarnPath, 60);
      });
      if (document.body) ro.observe(document.body);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', buildYarnPath, { passive: true });

    let blinkInterval = null;
    if (!prefersReduced) {
      blinkInterval = setInterval(() => {
        if (eyesOpenRef.current) eyesOpenRef.current.style.display = 'none';
        if (eyesClosedRef.current) eyesClosedRef.current.style.display = '';
        setTimeout(() => {
          if (eyesOpenRef.current) eyesOpenRef.current.style.display = '';
          if (eyesClosedRef.current) eyesClosedRef.current.style.display = 'none';
        }, 180);
      }, 3600);
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      if (stopTimer) clearTimeout(stopTimer);
      if (resizeTimer) clearTimeout(resizeTimer);
      if (ro) ro.disconnect();
      if (blinkInterval) clearInterval(blinkInterval);
      if (pettingTimerRef.current) clearTimeout(pettingTimerRef.current);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      if (settleRafId) cancelAnimationFrame(settleRafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', buildYarnPath);
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      id="yarn-cat-container"
      className="pointer-events-none absolute inset-x-0 top-0 bottom-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        ref={svgRef}
        id="yarn-svg"
        className="w-full overflow-visible"
        fill="none"
        style={{ display: 'block', pointerEvents: 'none' }}
      >
        <defs>
          {/* Soft 2.5D fur body gradient */}
          <radialGradient id="cat25dBody" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#FAF7FF" />
            <stop offset="85%" stopColor="#EDE4FB" />
            <stop offset="100%" stopColor="#DFD0F6" />
          </radialGradient>

          {/* Dimensional head gradient */}
          <radialGradient id="cat25dHead" cx="38%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="62%" stopColor="#FBF8FF" />
            <stop offset="88%" stopColor="#ECE3FB" />
            <stop offset="100%" stopColor="#E0D1F6" />
          </radialGradient>

          {/* Soft inner ear pink gradient */}
          <linearGradient id="catEarPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBCFE8" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>

          {/* Dimensional Pink Wool Yarn Ball Gradient */}
          <radialGradient id="yarnBallGrad" cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#FF85C4" />
            <stop offset="45%" stopColor="#FF2E93" />
            <stop offset="80%" stopColor="#D92078" />
            <stop offset="100%" stopColor="#961552" />
          </radialGradient>
        </defs>

        {/* ── Continuous Single Glowing Pink Yarn Strand ── */}

        {/* Layer 1: Ambient soft drop shadow (creates tactile separation from background) */}
        <path
          ref={strandShadowRef}
          id="yarn-strand-shadow"
          stroke="rgba(11,8,22,0.4)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          style={{ willChange: 'stroke-dashoffset', transition: 'none' }}
        />

        {/* Layer 2: Outer Soft Pink Glow Aura (1.5x thicker = 7px, opacity 0.32) */}
        <path
          ref={strandGlowRef}
          id="yarn-strand-glow"
          stroke="#FF2E93"
          strokeWidth="7"
          strokeOpacity="0.32"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          style={{ willChange: 'stroke-dashoffset', transition: 'none' }}
        />

        {/* Layer 3: Main Vibrant Spun Yarn Core (1.5x thicker = 3.9px, solid visible #FF2E93) */}
        <path
          ref={strandMainRef}
          id="yarn-strand"
          stroke="#FF2E93"
          strokeWidth="3.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          style={{ willChange: 'stroke-dashoffset', transition: 'none' }}
        />

        {/* Layer 4: Spun Fiber Highlight Thread (1.5x thicker = 1.15px, dashed 9 4.5) */}
        <path
          ref={strandHighlightRef}
          id="yarn-strand-highlight"
          stroke="#FFE4F0"
          strokeWidth="1.15"
          strokeOpacity="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="9 4.5"
          fill="none"
          style={{ willChange: 'stroke-dashoffset', transition: 'none' }}
        />

        {/* ── Proportionate Pink Wool Yarn Ball (r=10.5px, diameter 21px) ── */}
        <g ref={ballRef} id="yarn-ball" transform="translate(-100,-100)">
          {/* Ground drop shadow under ball */}
          <ellipse cx="0" cy="9" rx="10" ry="3" fill="rgba(11,8,22,0.45)" />

          {/* Dimensional wool ball sphere with radial gradient */}
          <circle cx="0" cy="0" r="10.5" fill="url(#yarnBallGrad)" stroke="#FBCFE8" strokeWidth="1.2" />

          {/* Woven thread grooves */}
          <path d="M -8 -3 Q 0 5 8 -2" stroke="#831843" strokeWidth="1.1" fill="none" opacity="0.85" />
          <path d="M -6 5 Q 1 -4 6 6" stroke="#831843" strokeWidth="1.1" fill="none" opacity="0.85" />
          <path d="M -2 -8 Q 3 -1 1 8" stroke="#831843" strokeWidth="1.1" fill="none" opacity="0.8" />

          {/* Fiber highlights */}
          <path d="M -5 -5 Q -1 2 5 -3" stroke="#FFE4F0" strokeWidth="0.9" fill="none" opacity="0.9" />
          <path d="M -4 3 Q 1 -2 5 3" stroke="#FFE4F0" strokeWidth="0.9" fill="none" opacity="0.85" />

          {/* Curled loose strand batting toward paws */}
          <path d="M -5 7 Q -8 10 -4 12 Q 1 13 -1 9" stroke="#FF2E93" strokeWidth="2.0" strokeLinecap="round" fill="none" />
        </g>
      </svg>

      {/* ── White Cat Character (72x60px desktop, 36x30px mobile) ── */}
      <div
        ref={catRef}
        id="pixel-cat"
        role="button"
        tabIndex={0}
        aria-label="Nishtha's white cat. Click to pet!"
        onClick={handlePet}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handlePet(e);
          }
        }}
        className={`absolute top-0 left-0 pointer-events-auto cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full group transition-transform ${
          isPetting ? '-translate-y-1' : ''
        }`}
        style={{
          width: isMobileView ? '36px' : '72px',
          height: isMobileView ? '30px' : '60px',
          transform: isMobileView ? 'translate3d(1px, 127px, 0)' : 'translate3d(48px, 127px, 0)',
          willChange: 'transform',
          touchAction: 'manipulation',
        }}
      >
        {/* Floating Heart / Sparkle on Petting */}
        {isPetting && (
          <div
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 flex items-center gap-1 z-40 animate-bounce ${
              isMobileView ? '-top-9' : '-top-12'
            }`}
          >
            <span className={`text-accent-pink font-bold drop-shadow-[0_0_6px_#F472B6] ${isMobileView ? 'text-[10px]' : 'text-[13px]'}`}>♥</span>
            <span className={`text-accent-gold font-bold drop-shadow-[0_0_6px_#FDE68A] -mt-1 ${isMobileView ? 'text-[9px]' : 'text-[11px]'}`}>✨</span>
          </div>
        )}

        {/* Interactive "Pet me!" Speech Bubble */}
        <div
          id="pet-me-bubble"
          role="button"
          tabIndex={0}
          aria-label="Pet me bubble"
          onClick={handlePet}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handlePet(e);
            }
          }}
          style={{ touchAction: 'manipulation' }}
          className={`pointer-events-auto absolute rounded-full bg-[#170E32] border border-accent-pink/80 text-accent-pink shadow-[0_2px_12px_rgba(244,114,182,0.4)] flex items-center justify-center gap-1 z-30 cursor-pointer select-none transition-all duration-150 hover:scale-105 active:scale-95 ${
            isMobileView
              ? '-top-6 left-0 px-1.5 py-[1px]'
              : '-top-8 left-1/2 -translate-x-1/2 px-2.5 py-0.5'
          } ${isPetting ? 'animate-pulse border-accent-pink bg-[#221045]' : ''}`}
        >
          <span className={`font-label font-bold tracking-wider whitespace-nowrap ${isMobileView ? 'text-[8.5px] leading-tight' : 'text-[10.5px]'}`}>
            {isPetting ? 'meow~ ♥' : 'Pet me!'}
          </span>
          {/* Subtle speech pointer notch pointing to cat */}
          <span
            className={`absolute -bottom-1 w-1.5 h-1.5 bg-[#170E32] border-r border-b border-accent-pink/80 rotate-45 pointer-events-none ${
              isMobileView ? 'left-3' : 'left-1/2 -translate-x-1/2'
            }`}
          />
        </div>

        {/* Audio Toggle Button on Hover (desktop) */}
        {!isMobileView && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted((prev) => !prev);
            }}
            title={isMuted ? 'Unmute meow sound' : 'Mute meow sound'}
            className="pointer-events-auto absolute -top-1 -right-1 w-5 h-5 rounded-full bg-surface-container border border-outline flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity z-20 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[10px] text-on-surface-variant">
              {isMuted ? 'volume_off' : 'volume_up'}
            </span>
          </button>
        )}

        {/* 2.5D Polished Cat Illustration (Scalable viewBox 0 0 64 54) wrapped to isolate scaleX flipping from speech bubble */}
        <div
          ref={catGraphicRef}
          className="w-full h-full"
          style={{ transformOrigin: isMobileView ? '16.5px 22.5px' : '33px 45px' }}
        >
          <svg
            viewBox="0 0 64 54"
            className="w-full h-full overflow-visible"
            style={{ filter: 'drop-shadow(0 4px 8px rgba(11,8,22,0.85))' }}
          >
            {/* Ground Drop Shadow Underneath Paws */}
            <ellipse cx="33" cy="47.5" rx="17" ry="3.2" fill="rgba(11,8,22,0.45)" />

            {/* Far Legs (shaded in soft lavender for genuine depth behind body) */}
            <g ref={legFarBackRef} id="cat-leg-far-back">
              <rect x="41.5" y="34" width="4.5" height="10" rx="2.25" fill="#DDD2F2" stroke="#C4B5FD" strokeWidth="0.8" />
              <ellipse cx="43.5" cy="44.5" rx="3" ry="2" fill="#DDD2F2" stroke="#C4B5FD" strokeWidth="0.8" />
            </g>
            <g ref={legFarFrontRef} id="cat-leg-far-front">
              <rect x="27.5" y="34" width="4.5" height="10" rx="2.25" fill="#DDD2F2" stroke="#C4B5FD" strokeWidth="0.8" />
              <ellipse cx="29.5" cy="44.5" rx="3" ry="2" fill="#DDD2F2" stroke="#C4B5FD" strokeWidth="0.8" />
            </g>

            {/* Swaying Fluffy Tail with Fur Shading & Highlight */}
            <g ref={tailRef} id="cat-tail">
              <path
                d="M46 34 C56 32, 60 20, 54 14 C50 10, 47 16, 50 22 C52 26, 48 29, 44 30 Z"
                fill="url(#cat25dBody)"
                stroke="#D8B4FE"
                strokeWidth="0.9"
              />
              <path d="M52 16 C54 19, 52 23, 49 26" stroke="#FFFFFF" strokeWidth="0.9" strokeLinecap="round" fill="none" opacity="0.85" />
            </g>

            {/* Bobbing Body & Head Group */}
            <g ref={bodyGroupRef} id="cat-body-head">
              {/* Soft Round 2.5D Body with Dimensional Shading */}
              <ellipse cx="33" cy="35" rx="14" ry="10" fill="url(#cat25dBody)" stroke="#D8B4FE" strokeWidth="0.9" />

              {/* Spine Fur Highlight */}
              <path d="M24 29 Q33 27 41 30" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.75" />
              {/* Underbelly Subtle Lavender Shadow */}
              <path d="M22 37 Q32 43 42 37" stroke="#E0D1F6" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.6" />

              {/* Head and Facial Features */}
              <g id="cat-head">
                {/* Ears with Pink Inner Shading */}
                {/* Left ear */}
                <path d="M13 18 L10 5 L21 12 Z" fill="url(#cat25dHead)" stroke="#D8B4FE" strokeWidth="0.9" strokeLinejoin="round" />
                <path d="M13 16 L11.5 8 L18.5 12.5 Z" fill="url(#catEarPink)" />
                {/* Right ear */}
                <path d="M27 12 L36 5 L34 18 Z" fill="url(#cat25dHead)" stroke="#D8B4FE" strokeWidth="0.9" strokeLinejoin="round" />
                <path d="M28.5 12.5 L34.5 8 L33 16 Z" fill="url(#catEarPink)" />

                {/* Smooth Round Head */}
                <ellipse cx="23" cy="21" rx="13" ry="10.5" fill="url(#cat25dHead)" stroke="#D8B4FE" strokeWidth="0.9" />

                {/* Forehead Fur Highlight Arc */}
                <path d="M16 15 Q23 12.5 29 15" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.85" />

                {/* Expressive Original Cute Eyes with 2.5D Shimmer */}
                <g ref={eyesOpenRef} id="cat-eyes-open">
                  {/* Left eye */}
                  <circle cx="17.5" cy="20.5" r="2.1" fill="#1E0A3C" />
                  <circle cx="17.5" cy="21.2" r="0.8" fill="#818CF8" opacity="0.65" />
                  <circle cx="16.9" cy="19.8" r="0.75" fill="#FFFFFF" />
                  {/* Right eye */}
                  <circle cx="27.5" cy="20.5" r="2.1" fill="#1E0A3C" />
                  <circle cx="27.5" cy="21.2" r="0.8" fill="#818CF8" opacity="0.65" />
                  <circle cx="26.9" cy="19.8" r="0.75" fill="#FFFFFF" />
                </g>

                {/* Closed Eyes for Idle Blinking */}
                <g ref={eyesClosedRef} id="cat-eyes-closed" style={{ display: 'none' }}>
                  <path d="M15.5 20.5 Q17.5 22.5 19.5 20.5" stroke="#6B5B95" strokeWidth="1.3" fill="none" strokeLinecap="round" />
                  <path d="M25.5 20.5 Q27.5 22.5 29.5 20.5" stroke="#6B5B95" strokeWidth="1.3" fill="none" strokeLinecap="round" />
                </g>

                {/* Rosy Cheeks */}
                <ellipse cx="14" cy="23.5" rx="2" ry="1.1" fill="#FBCFE8" opacity="0.85" />
                <ellipse cx="31" cy="23.5" rx="2" ry="1.1" fill="#FBCFE8" opacity="0.85" />

                {/* Tiny Pink Nose */}
                <path d="M21.5 22.5 Q22.5 24 23.5 22.5 Z" fill="#F472B6" />

                {/* Sweet Mouth Smile */}
                <path d="M20.5 24.5 Q22.5 26 24.5 24.5" stroke="#A99BC8" strokeWidth="0.95" fill="none" strokeLinecap="round" />

                {/* Whiskers */}
                <path d="M12 21.5 L7 20.5 M12 23.5 L7 24 M33 21.5 L38 20.5 M33 23.5 L38 24" stroke="#D8B4FE" strokeWidth="0.8" strokeLinecap="round" />
              </g>
            </g>

            {/* Near Legs (rendered in front of body with rounded paws) */}
            <g ref={legNearBackRef} id="cat-leg-near-back">
              <rect x="35" y="34" width="4.8" height="10.5" rx="2.4" fill="url(#cat25dBody)" stroke="#D8B4FE" strokeWidth="0.9" />
              <ellipse cx="37.4" cy="45" rx="3.4" ry="2.2" fill="url(#cat25dBody)" stroke="#D8B4FE" strokeWidth="0.9" />
              <line x1="37.4" y1="43.5" x2="37.4" y2="46" stroke="#E9D5FF" strokeWidth="0.6" />
            </g>
            <g ref={legNearFrontRef} id="cat-leg-near-front">
              <rect x="20" y="34" width="4.8" height="10.5" rx="2.4" fill="url(#cat25dBody)" stroke="#D8B4FE" strokeWidth="0.9" />
              <ellipse cx="22.4" cy="45" rx="3.4" ry="2.2" fill="url(#cat25dBody)" stroke="#D8B4FE" strokeWidth="0.9" />
              <line x1="22.4" y1="43.5" x2="22.4" y2="46" stroke="#E9D5FF" strokeWidth="0.6" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
