import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { SHOWREEL_VIDEO_URL } from "@/data/portfolio";

export function ShowreelSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Autoplay may be blocked by browser policy
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="showreel"
      className="relative overflow-hidden border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <BlurFade delay={0.1} inView>
          <Badge
            variant="secondary"
            className="mb-3 border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-primary"
          >
            Featured Highlights
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Motion Showreel
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            A quick compilation of high-impact visual style edits, motion
            designs, and key transitions.
          </p>
        </BlurFade>

        <BlurFade delay={0.25} inView>
          <Card className="group relative mt-10 overflow-hidden rounded-2xl border-border bg-card p-1.5 shadow-2xl">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
              <video
                ref={videoRef}
                src={SHOWREEL_VIDEO_URL}
                muted={isMuted}
                playsInline
                loop
                controls
                preload="metadata"
                onLoadedData={() => setIsLoaded(true)}
                className={`size-full object-cover transition-opacity duration-700 ${
                  isLoaded ? "opacity-100" : "opacity-0"
                }`}
              >
                Your browser does not support the video tag.
              </video>

              {!isLoaded && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-card">
                  <div className="size-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                </div>
              )}

              <div className="absolute right-4 bottom-4 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Button
                  type="button"
                  size="icon"
                  variant="secondary"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
                  className="rounded-full border border-border bg-background/70 backdrop-blur-md hover:bg-primary hover:text-primary-foreground cursor-pointer"
                >
                  {isMuted ? <VolumeX /> : <Volume2 />}
                </Button>
              </div>
            </div>

            <BorderBeam
              size={260}
              duration={10}
              colorFrom="#e11d48"
              colorTo="#6366f1"
            />
          </Card>
        </BlurFade>
      </div>
    </section>
  );
}
