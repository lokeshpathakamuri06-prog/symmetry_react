import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const VIDEO_SOURCES = {
  desktop: '/images/projects/scroll-showcase-desktop.mp4',
  mobile: '/images/projects/scroll-showcase-mobile.mp4',
};
const POSTER_SRC = '/images/projects/scroll-showcase-poster.webp';

/**
 * A pinned, scroll-scrubbed video. The video is fetched only near the section
 * and remains a poster until its complete timeline is buffered for seeking.
 */
export const ScrollVideoShowcase = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const durationRef = useRef(0);
  const pendingTimeRef = useRef(null);
  const rafRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || reduceMotion || !('IntersectionObserver' in window)) return undefined;

    const connection = navigator.connection;
    const limitedConnection = connection?.saveData || /^(slow-2g|2g)$/.test(connection?.effectiveType || '');
    const limitedDevice = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 4;
    if (limitedConnection || limitedDevice || !video.canPlayType('video/mp4')) return undefined;

    let loadObserver;
    let activationObserver;
    let trigger;
    let disposed = false;
    let sourceLoaded = false;
    let isPrepared = false;
    let activationStarted = false;
    let isNearVideo = false;
    let pageHasScrolled = window.scrollY > 0;
    let videoFrameVisible = false;

    const isFullyBuffered = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return false;
      let end = 0;
      for (let i = 0; i < video.buffered.length; i += 1) {
        const start = video.buffered.start(i);
        if (start > end + 0.1) break;
        end = Math.max(end, video.buffered.end(i));
      }
      return end >= video.duration - Math.max(0.15, video.duration * 0.005);
    };

    const revealVideoFrame = () => {
      if (disposed || !trigger || videoFrameVisible) return;
      videoFrameVisible = true;
      setVideoReady(true);
    };

    const applyTime = () => {
      rafRef.current = null;
      if (disposed || !isPrepared || pendingTimeRef.current == null) return;
      const nextTime = Math.max(0, Math.min(durationRef.current, pendingTimeRef.current));
      if (Math.abs(video.currentTime - nextTime) > 0.016) {
        video.currentTime = nextTime;
      } else {
        revealVideoFrame();
      }
    };

    const onVideoSeeked = () => revealVideoFrame();

    const seekToProgress = (progress) => {
      pendingTimeRef.current = progress * durationRef.current;
      if (rafRef.current === null) rafRef.current = requestAnimationFrame(applyTime);
    };

    const activateScroll = async () => {
      if (disposed || !isPrepared || trigger || activationStarted) return;
      const { top, bottom } = section.getBoundingClientRect();
      if (bottom <= 0 || top < -16 || top > window.innerHeight + 160) return;

      activationStarted = true;
      try {
        const [gsapModule, scrollTriggerModule] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (disposed) return;
        const gsap = gsapModule.default;
        const { ScrollTrigger } = scrollTriggerModule;
        gsap.registerPlugin(ScrollTrigger);
        durationRef.current = video.duration;
        trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: () => (window.matchMedia('(max-width: 767px)').matches ? '+=220%' : '+=300%'),
          pin: frameRef.current,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => seekToProgress(self.progress),
        });
        video.pause();
        ScrollTrigger.refresh();
        seekToProgress(trigger.progress);
      } catch (error) {
        activationStarted = false;
        console.error('Scroll video animation could not be initialized', error);
        return;
      }
      activationObserver?.disconnect();
      window.removeEventListener('scroll', activateScroll);
    };

    const onBufferProgress = () => {
      if (disposed || isPrepared || !isFullyBuffered()) return;
      isPrepared = true;
      activationObserver = new IntersectionObserver(activateScroll, { rootMargin: '160px 0px' });
      activationObserver.observe(section);
      window.addEventListener('scroll', activateScroll, { passive: true });
      activateScroll();
    };

    const loadVideo = () => {
      if (disposed || sourceLoaded) return;
      sourceLoaded = true;
      video.preload = 'auto';
      video.src = window.matchMedia('(max-width: 767px)').matches
        ? VIDEO_SOURCES.mobile
        : VIDEO_SOURCES.desktop;
      video.load();
    };

    const maybeLoadVideo = () => {
      if (!isNearVideo || !pageHasScrolled) return;
      loadVideo();
      loadObserver.disconnect();
      window.removeEventListener('scroll', onPageScroll);
    };

    const onPageScroll = () => {
      if (window.scrollY > 0) pageHasScrolled = true;
      maybeLoadVideo();
    };

    video.addEventListener('progress', onBufferProgress);
    video.addEventListener('canplaythrough', onBufferProgress);
    video.addEventListener('loadedmetadata', onBufferProgress);
    video.addEventListener('seeked', onVideoSeeked);
    window.addEventListener('scroll', onPageScroll, { passive: true });

    loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          isNearVideo = true;
          maybeLoadVideo();
        }
      },
      { rootMargin: '2000px 0px' },
    );
    loadObserver.observe(section);

    return () => {
      disposed = true;
      loadObserver?.disconnect();
      activationObserver?.disconnect();
      video.removeEventListener('progress', onBufferProgress);
      video.removeEventListener('canplaythrough', onBufferProgress);
      video.removeEventListener('loadedmetadata', onBufferProgress);
      video.removeEventListener('seeked', onVideoSeeked);
      window.removeEventListener('scroll', onPageScroll);
      window.removeEventListener('scroll', activateScroll);
      trigger?.kill();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} className="relative w-full bg-[#131E20]" aria-label="Cinematic interior design walkthrough">
      <div ref={frameRef} className="relative h-[100svh] min-h-[520px] w-full overflow-hidden bg-[#131E20]">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="none"
          fetchPriority="low"
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
        />
        <img
          src={POSTER_SRC}
          alt="Preview of a Symmetry Interiors project"
          loading="eager"
          decoding="async"
          fetchPriority="low"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${videoReady ? 'opacity-0' : 'opacity-100'}`}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/40 to-transparent" aria-hidden="true" />
        {videoReady && (
          <p className="pointer-events-none absolute inset-x-0 bottom-7 text-center text-[11px] uppercase tracking-[0.28em] text-white/75">
            Scroll to explore
          </p>
        )}
      </div>
    </section>
  );
};

export default ScrollVideoShowcase;
