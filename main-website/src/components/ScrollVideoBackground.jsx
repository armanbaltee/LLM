import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Import every ezgif frame via Vite glob (eager → resolved URLs) ── */
const frameModules = import.meta.glob(
  '../assets/images/ezgif-frame-*.jpg',
  { eager: true, import: 'default' }
);

/* Sort numerically (frame-002 after frame-001, etc.) */
const framePaths = Object.entries(frameModules)
  .sort(([a], [b]) => {
    const numA = parseInt(a.match(/(\d+)\.jpg/)[1]);
    const numB = parseInt(b.match(/(\d+)\.jpg/)[1]);
    return numA - numB;
  })
  .map(([, url]) => url);

const FRAME_COUNT = framePaths.length;

/**
 * Fixed full-viewport canvas that scrubs through every frame
 * based on the *total* page scroll progress.
 * Place this once inside App – it sits behind all content.
 */
export default function ScrollVideoBackground() {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  /* ── Draw a single frame, cover-fitted to the canvas ── */
  const renderFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Cover-fit: scale to fill, center overflow
    const scale = Math.max(
      canvas.width / img.naturalWidth,
      canvas.height / img.naturalHeight
    );
    const x = (canvas.width - img.naturalWidth * scale) / 2;
    const y = (canvas.height - img.naturalHeight * scale) / 2;
    ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    /* ── Size the canvas to the viewport ── */
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(currentFrameRef.current);
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    /* ── Preload every frame into Image objects ── */
    if (FRAME_COUNT === 0) {
      setIsLoaded(true);
      return;
    }

    let loaded = 0;
    const images = new Array(FRAME_COUNT);

    framePaths.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      
      const handleImageLoad = () => {
        loaded++;
        setLoadProgress(Math.round((loaded / FRAME_COUNT) * 100));
        if (loaded === FRAME_COUNT) {
          setIsLoaded(true);
          renderFrame(0);
        }
      };

      img.onload = handleImageLoad;
      img.onerror = () => {
        console.warn(`Failed to load frame: ${src}`);
        handleImageLoad();
      };
      
      images[i] = img;
    });

    imagesRef.current = images;

    return () => {
      window.removeEventListener('resize', updateSize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [renderFrame]);

  /* ── Init GSAP scroll-scrub AFTER all images are loaded ── */
  useEffect(() => {
    if (!isLoaded) return;

    const obj = { frame: 0 };

    /*
     * Scrub from frame 0 → last frame across the ENTIRE document scroll.
     * trigger: document.body, start: top top, end: bottom bottom
     * = maps 0% scroll → frame 0, 100% scroll → last frame.
     */
    const tween = gsap.to(obj, {
      frame: FRAME_COUNT - 1,
      snap: 'frame',
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,         // slight smoothing
        invalidateOnRefresh: true,
      },
      onUpdate: () => {
        const idx = Math.round(obj.frame);
        if (idx !== currentFrameRef.current) {
          currentFrameRef.current = idx;
          renderFrame(idx);
        }
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [isLoaded, renderFrame]);

  return (
    <>
      {/* Fixed canvas behind everything */}
      <canvas ref={canvasRef} className="scroll-bg-canvas" />

      {/* Subtle dark overlay so content sections are always readable */}
      <div className="scroll-bg-overlay" />

      {/* Loading screen while frames preload */}
      <div className={`scroll-bg-loader ${isLoaded ? 'loaded' : ''}`}>
        <div className="loader-inner">
          <div className="loader-ring">
            <svg viewBox="0 0 100 100">
              <circle className="loader-ring-bg" cx="50" cy="50" r="44" />
              <circle
                className="loader-ring-fill"
                cx="50" cy="50" r="44"
                style={{
                  strokeDashoffset: 276.46 - (276.46 * loadProgress) / 100,
                }}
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
