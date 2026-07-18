import { useEffect, useRef, useState, useCallback } from 'react';

/* ── Eager-import every frame via Vite glob ── */
const frameModules = import.meta.glob(
  '../assets/images/ezgif-frame-*.jpg',
  { eager: true, import: 'default' }
);

/* Sort numerically so frame-002 comes after frame-001 */
const framePaths = Object.entries(frameModules)
  .sort(([a], [b]) => {
    const numA = parseInt(a.match(/(\d+)\.jpg/)[1]);
    const numB = parseInt(b.match(/(\d+)\.jpg/)[1]);
    return numA - numB;
  })
  .map(([, url]) => url);

const FRAME_COUNT = framePaths.length;

/**
 * Fixed full-viewport canvas that scrubs through frames
 * based on the scroll position of the portal's .page-content container.
 */
export default function AnimatedBackground() {
  const canvasRef       = useRef(null);
  const imagesRef       = useRef([]);
  const currentFrameRef = useRef(0);
  const rafRef          = useRef(null);
  const targetFrameRef  = useRef(0);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded]         = useState(false);

  /* ── Draw a single frame, cover-fitted to the canvas ── */
  const renderFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const scale = Math.max(
      canvas.width  / img.naturalWidth,
      canvas.height / img.naturalHeight
    );
    const x = (canvas.width  - img.naturalWidth  * scale) / 2;
    const y = (canvas.height - img.naturalHeight * scale) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
  }, []);

  /* ── Resize canvas to viewport ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(currentFrameRef.current);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [renderFrame]);

  /* ── Preload all frames ── */
  useEffect(() => {
    let loaded = 0;
    const images = new Array(FRAME_COUNT);
    framePaths.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loaded++;
        setLoadProgress(Math.round((loaded / FRAME_COUNT) * 100));
        if (loaded === FRAME_COUNT) {
          setIsLoaded(true);
          renderFrame(0);
        }
      };
      images[i] = img;
    });
    imagesRef.current = images;
  }, [renderFrame]);

  /* ── Smooth RAF interpolation loop ── */
  useEffect(() => {
    if (!isLoaded) return;

    const tick = () => {
      rafRef.current = requestAnimationFrame(tick);
      const current = currentFrameRef.current;
      const target  = targetFrameRef.current;
      if (current === target) return;

      // Lerp towards target frame for smooth scrubbing
      const next = current + (target - current) * 0.15;
      const idx  = Math.round(next);
      currentFrameRef.current = next;

      if (idx !== Math.round(current)) {
        renderFrame(Math.min(idx, FRAME_COUNT - 1));
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isLoaded, renderFrame]);

  /* ── Attach scroll listener to .page-content ── */
  useEffect(() => {
    if (!isLoaded) return;

    const handleScroll = (e) => {
      const el = e.currentTarget;
      const maxScroll = el.scrollHeight - el.clientHeight;
      const progress  = maxScroll > 0 ? el.scrollTop / maxScroll : 0;
      targetFrameRef.current = Math.min(
        Math.round(progress * (FRAME_COUNT - 1)),
        FRAME_COUNT - 1
      );
    };

    // .page-content may not exist yet on first render — poll briefly
    let el = null;
    const tryAttach = () => {
      el = document.querySelector('.page-content');
      if (el) {
        el.addEventListener('scroll', handleScroll, { passive: true });
      }
    };

    tryAttach();
    // Retry once after React finishes painting (route change etc.)
    const t = setTimeout(tryAttach, 300);

    return () => {
      clearTimeout(t);
      el?.removeEventListener('scroll', handleScroll);
    };
  }, [isLoaded]);

  return (
    <>
      {/* Fixed canvas – z-index 0, behind everything */}
      <canvas ref={canvasRef} className="scroll-bg-canvas" />

      {/* Dark overlay for readability */}
      <div className="scroll-bg-overlay" />

      {/* Loading screen */}
      <div className={`scroll-bg-loader ${isLoaded ? 'loaded' : ''}`}>
        <div className="loader-inner">
          <div className="loader-ring">
            <svg viewBox="0 0 100 100">
              <circle className="loader-ring-bg"   cx="50" cy="50" r="44" />
              <circle
                className="loader-ring-fill"
                cx="50" cy="50" r="44"
                style={{ strokeDashoffset: 276.46 - (276.46 * loadProgress) / 100 }}
              />
            </svg>
            <span className="loader-percent">{loadProgress}%</span>
          </div>
          <span className="loader-label">Loading experience</span>
        </div>
      </div>
    </>
  );
}
