import { useEffect, useRef } from "react";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Native controls remain available if a browser restricts autoplay.
      });
    }
  }, []);

  return (
    <section
      id="estate-video"
      aria-label="Dovecote Estate promotional video"
      className="bg-white pt-[100px] sm:pt-[76px] lg:pt-[86px]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          className="h-full w-full object-contain"
          src="/videos/dovecote-stanley-v6-1080p.mp4"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="auto"
        />
      </div>
    </section>
  );
}
