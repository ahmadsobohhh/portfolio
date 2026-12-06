import { useEffect, useRef } from "react";

/*
 * The clip is pre-rendered as forward + reverse ("ping-pong"), so a plain native `loop`
 * gives a seamless back-and-forth with zero per-frame JavaScript. Playback pauses whenever
 * the hero is off-screen or the tab is hidden, and is disabled for reduced-motion users.
 */
export const SpaceBackground = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;

    const sync = () => {
      const shouldPlay = inView && !document.hidden && !reducedMotion.matches;
      if (shouldPlay) {
        if (video.paused) video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(video);

    // Some browsers (iOS Low Power Mode, bfcache restores) pause media on their own; resume when allowed.
    const resume = () => sync();

    sync();
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);
    window.addEventListener("pageshow", resume);
    video.addEventListener("pause", resume);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
      window.removeEventListener("pageshow", resume);
      video.removeEventListener("pause", resume);
    };
  }, []);

  return (
    <div className="space-background" aria-hidden="true">
      <video
        ref={videoRef}
        className="space-background-video"
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        preload="auto"
        poster="/media/black-hole.webp"
      >
        <source src="/media/black-hole-loop.webm" type="video/webm" />
        <source src="/media/black-hole-loop.mp4" type="video/mp4" />
      </video>
    </div>
  );
};
