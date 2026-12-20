import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handlePlay = () => {
    setHasStarted(true);
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Controls remain visible so the visitor can initiate playback manually if blocked.
        });
      }
    }
  };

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
          poster="/videos/dovecote-stanley-v6-poster.jpg"
          controls={hasStarted}
          playsInline
          preload="none"
        />

        {!hasStarted && (
          <button
            type="button"
            onClick={handlePlay}
            aria-label="Play Dovecote Estate promotional video"
            className="group absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-inset"
          >
            <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-white/90 text-forest-green shadow-lg backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-white">
              <Play className="h-7 w-7 md:h-8 md:w-8 fill-current translate-x-0.5" />
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
