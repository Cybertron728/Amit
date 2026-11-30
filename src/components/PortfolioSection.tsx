import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import {
  PORTFOLIO_ITEMS,
  type PortfolioItem,
  type ProjectCategory,
} from "@/data/portfolio";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Works" },
  { id: "ugc", label: "UGC & Fitness" },
  { id: "motion", label: "Motion Graphics" },
  { id: "creative", label: "Creative & 3D" },
];

function PortfolioCard({
  item,
  index,
  onSelect,
}: {
  item: PortfolioItem;
  index: number;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startPreview = useCallback(() => {
    setIsPlaying(true);
    videoRef.current?.play().catch(() => {});
  }, []);

  const stopPreview = useCallback(() => {
    setIsPlaying(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }, []);

  // Auto-preview visible card on touch/mobile devices
  useEffect(() => {
    const isTouchOrSmall =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        window.innerWidth < 768);
    if (!isTouchOrSmall || !cardRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startPreview();
          } else {
            stopPreview();
          }
        });
      },
      { threshold: 0.65 }
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [startPreview, stopPreview]);

  return (
    <BlurFade delay={0.08 * index} inView>
      <Card
        ref={cardRef}
        onClick={onSelect}
        onMouseEnter={startPreview}
        onMouseLeave={stopPreview}
        className="group relative mx-auto flex h-full w-full max-w-[260px] flex-col overflow-hidden border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 sm:max-w-none cursor-pointer"
      >
        <div className="relative aspect-[4/5] max-h-[270px] w-full overflow-hidden bg-black sm:max-h-none">
          <img
            src={item.poster}
            alt={item.title}
            loading="lazy"
            className={`size-full object-cover transition-opacity duration-500 ${
              isPlaying ? "opacity-0" : "opacity-100"
            }`}
          />
          <video
            ref={videoRef}
            src={item.file}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
              isPlaying ? "opacity-100" : "opacity-0"
            }`}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />

          <div className="absolute top-3 left-3 z-10">
            <Badge
              variant="secondary"
              className="border border-border bg-background/75 text-[11px] font-semibold backdrop-blur-md"
            >
              {item.categoryLabel}
            </Badge>
          </div>

          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-primary/90 text-primary-foreground shadow-lg backdrop-blur-md">
              <Play className="size-5 fill-current pl-0.5" />
            </div>
          </div>
        </div>

        <CardHeader className="gap-1.5 pt-4">
          <CardTitle className="font-heading text-lg font-bold text-foreground">
            {item.title}
          </CardTitle>
          <CardDescription className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {item.desc}
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-auto pt-0 pb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors group-hover:text-accent">
            Watch in Theater Mode
          </span>
        </CardContent>

        {isPlaying && (
          <BorderBeam
            size={180}
            duration={6}
            colorFrom="#e11d48"
            colorTo="#6366f1"
          />
        )}
      </Card>
    </BlurFade>
  );
}

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null);

  const filteredItems =
    activeFilter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const handleNavigate = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex === null || filteredItems.length === 0) return;
      setSelectedIndex(
        (selectedIndex + direction + filteredItems.length) %
          filteredItems.length
      );
    },
    [filteredItems.length, selectedIndex]
  );

  const toggleLightboxMute = useCallback(() => {
    if (lightboxVideoRef.current) {
      lightboxVideoRef.current.muted = !lightboxVideoRef.current.muted;
      setIsMuted(lightboxVideoRef.current.muted);
    }
  }, []);

  // Keyboard shortcuts while Theater Mode Dialog is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleNavigate(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNavigate(1);
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleLightboxMute();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNavigate, selectedIndex, toggleLightboxMute]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <BlurFade delay={0.1} inView>
          <Badge
            variant="secondary"
            className="mb-3 border border-accent/30 bg-secondary/70 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-secondary-foreground"
          >
            Selected Works
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Edits Gallery
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Hover on desktop or scroll on mobile to preview live motion. Click
            any card to play with sound in theater mode.
          </p>
        </BlurFade>

        {/* Filter Pills */}
        <BlurFade delay={0.2} inView>
          <div className="mt-8 mb-12 flex flex-wrap justify-center gap-2.5">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <Button
                  key={filter.id}
                  type="button"
                  size="sm"
                  variant={isActive ? "default" : "outline"}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setSelectedIndex(null);
                  }}
                  className="rounded-full px-5 text-xs font-bold tracking-wider uppercase cursor-pointer"
                >
                  {filter.label}
                </Button>
              );
            })}
          </div>
        </BlurFade>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <PortfolioCard
              key={item.id}
              item={item}
              index={idx}
              onSelect={() => {
                setIsMuted(false);
                setSelectedIndex(idx);
              }}
            />
          ))}
        </div>
      </div>

      {/* Theater Mode Dialog */}
      <Dialog
        open={activeItem !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-border bg-card p-0">
          {activeItem && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-[9/16] max-h-[75vh] w-full bg-black">
                <video
                  key={activeItem.file}
                  ref={lightboxVideoRef}
                  src={activeItem.file}
                  autoPlay
                  loop
                  playsInline
                  controls
                  muted={isMuted}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6">
                <DialogHeader>
                  <Badge
                    variant="secondary"
                    className="mb-2 w-fit border border-primary/30 bg-primary/10 text-primary"
                  >
                    {activeItem.categoryLabel}
                  </Badge>
                  <DialogTitle className="font-heading text-2xl font-bold text-foreground">
                    {activeItem.title}
                  </DialogTitle>
                  <DialogDescription className="pt-2 text-sm leading-relaxed text-muted-foreground">
                    {activeItem.desc}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={toggleLightboxMute}
                    className="rounded-full cursor-pointer"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX data-icon="inline-start" />
                        Muted (M)
                      </>
                    ) : (
                      <>
                        <Volume2 data-icon="inline-start" />
                        Sound On (M)
                      </>
                    )}
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Previous project"
                      onClick={() => handleNavigate(-1)}
                      className="rounded-full cursor-pointer"
                    >
                      <ChevronLeft />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Next project"
                      onClick={() => handleNavigate(1)}
                      className="rounded-full cursor-pointer"
                    >
                      <ChevronRight />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
