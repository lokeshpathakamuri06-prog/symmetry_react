import React, { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import './ScrollAnimation.css';

const FRAME_COUNT = 31;
const FRAME_PATH = '/bannerAnimated/ezgif-frame-';
const FRAME_SUFFIX = '.jpg';
const CANVAS_BACKGROUND = '#d8c4ae';
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'pft7pzaf';

const framePath = (index) => {
  const localPath = `${FRAME_PATH}${String(index + 1).padStart(3, '0')}${FRAME_SUFFIX}`;
  const publicId = `symmetry/banners/ezgif-frame-${String(index + 1).padStart(3, '0')}`;
  // Keep the local path as a fallback if a Cloudinary frame is temporarily unavailable.
  return {
    cloudinary: `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,c_limit,w_1920/${publicId}`,
    local: localPath,
  };
};

const drawFrame = (canvas, image, dpr) => {
  if (!canvas || !image) return;

  const context = canvas.getContext('2d');
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!context || !width || !height) return;

  // Cover the complete hero viewport so there are no side gutters on wide screens.
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const offsetX = (width - drawWidth) / 2;
  const offsetY = (height - drawHeight) / 2;

  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.fillStyle = CANVAS_BACKGROUND;
  context.fillRect(0, 0, width, height);
  context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
};

const findLoadedFrame = (frames, index) => {
  if (frames[index]) return frames[index];
  for (let distance = 1; distance < frames.length; distance += 1) {
    if (frames[index - distance]) return frames[index - distance];
    if (frames[index + distance]) return frames[index + distance];
  }
  return null;
};

const ScrollAnimation = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef([]);
  const frameIndexRef = useRef(-1);
  const renderFrameRef = useRef(0);
  const dprRef = useRef(1);
  const [loadedCount, setLoadedCount] = useState(0);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    let cancelled = false;
    let completed = 0;
    let failed = 0;

    const preload = async () => {
      const loadedFrames = await Promise.all(
        Array.from({ length: FRAME_COUNT }, (_, index) => new Promise((resolve) => {
          const image = new Image();
          image.decoding = 'async';
          image.onload = () => resolve(image);
          image.onerror = () => resolve(null);
          const paths = framePath(index);
          image.src = paths.cloudinary;
          image.onerror = () => {
            image.onerror = () => resolve(null);
            image.src = paths.local;
          };
        }).then((image) => {
          completed += 1;
          if (!image) failed += 1;
          if (!cancelled) {
            setLoadedCount(completed - failed);
          }
          return image;
        })),
      );

      if (cancelled) return;
      framesRef.current = loadedFrames;
      if (failed > 0) console.warn(`ScrollAnimation: ${failed} frame${failed === 1 ? '' : 's'} failed to load.`);
      setReady(true);
    };

    preload();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready || !canvasRef.current) return undefined;

    const canvas = canvasRef.current;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dprRef.current = dpr;
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      drawFrame(canvas, findLoadedFrame(framesRef.current, Math.max(frameIndexRef.current, 0)), dpr);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    return () => observer.disconnect();
  }, [ready]);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (!ready) return;
    const nextIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(progress * (FRAME_COUNT - 1))));
    if (nextIndex === frameIndexRef.current) return;
    frameIndexRef.current = nextIndex;
    cancelAnimationFrame(renderFrameRef.current);
    renderFrameRef.current = requestAnimationFrame(() => {
      drawFrame(canvasRef.current, findLoadedFrame(framesRef.current, nextIndex), dprRef.current);
    });
  });

  useEffect(() => () => cancelAnimationFrame(renderFrameRef.current), []);

  const progress = Math.round((loadedCount / FRAME_COUNT) * 100);

  return (
    <section ref={sectionRef} className="scroll-animation" aria-label="Symmetry Interiors animated interior sequence">
      <div className="scroll-animation__sticky">
        <canvas
          ref={canvasRef}
          className="scroll-animation__canvas"
          role="img"
          aria-label="Interior space assembling and disassembling as you scroll"
        />

        {!ready && (
          <div className="scroll-animation__loader" role="status" aria-live="polite">
            <span className="scroll-animation__spinner" aria-hidden="true" />
            <span>Preparing the space · {progress}%</span>
          </div>
        )}

      </div>
    </section>
  );
};

export default ScrollAnimation;
