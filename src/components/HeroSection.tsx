import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { Marquee } from "@/components/ui/marquee";
import { Particles } from "@/components/ui/particles";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { HERO_BG_IMAGE, HERO_ROLES, SPECIALTIES } from "@/data/portfolio";

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = HERO_ROLES[roleIndex];
    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === currentWord) {
      delay = 2000;
    } else if (isDeleting && displayText === "") {
      delay = 400;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayText === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
      } else if (isDeleting) {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-20 pb-24 text-center"
    >
      {/* Background image + Cinema dark vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url('${HERO_BG_IMAGE}')` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-secondary/40 blur-[140px]"
        aria-hidden="true"
      />

      {/* Magic UI Particles */}
      <Particles
        className="pointer-events-none absolute inset-0"
        quantity={75}
        ease={80}
        color="#e11d48"
        refresh={false}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4">
        <BlurFade delay={0.1} inView>
          <Badge
            variant="secondary"
            className="mb-6 border border-accent/30 bg-secondary/70 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-secondary-foreground backdrop-blur-md"
          >
            Motion Designer &amp; Content Editor
          </Badge>
        </BlurFade>

        <BlurFade delay={0.2} inView>
          <h1 className="font-heading min-h-[1.15em] text-5xl font-black tracking-tight text-foreground sm:text-7xl md:text-8xl">
            {displayText}
            <span
              className="ml-1 inline-block h-[0.9em] w-1 animate-pulse bg-primary align-middle"
              aria-hidden="true"
            />
          </h1>
        </BlurFade>

        <BlurFade delay={0.35} inView>
          <p className="mt-4 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground sm:text-xl md:text-2xl">
            Bringing your Story to Life with precision editing, kinetic
            typography, and high-retention visual rhythms.
          </p>
        </BlurFade>

        <BlurFade delay={0.5} inView>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ShimmerButton
              onClick={() => scrollToSection("portfolio")}
              shimmerColor="#e11d48"
              background="#0f0f23"
              className="h-12 px-8 text-base font-semibold tracking-wide cursor-pointer"
            >
              <span className="flex items-center gap-2 text-foreground">
                <Play className="size-4 fill-primary text-primary" />
                View Work
              </span>
            </ShimmerButton>

            <Button
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-border bg-card/60 px-8 text-base font-semibold text-foreground backdrop-blur-md hover:bg-secondary/60 cursor-pointer"
              render={<a href="#contact" />}
            >
              Get in Touch
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </BlurFade>
      </div>

      {/* Magic UI Marquee strip of specialties */}
      <div className="relative z-10 mt-16 w-full max-w-5xl px-4">
        <BlurFade delay={0.65} inView>
          <div className="relative overflow-hidden rounded-full border border-border bg-card/50 py-2.5 backdrop-blur-md">
            <Marquee pauseOnHover className="[--duration:28s] [--gap:2rem]">
              {SPECIALTIES.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground"
                >
                  <span className="size-1.5 rounded-full bg-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
          </div>
        </BlurFade>
      </div>

      <a
        href="#showreel"
        aria-label="Scroll to showreel"
        className="absolute bottom-6 z-10 flex items-center justify-center rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground animate-bounce cursor-pointer"
      >
        <ArrowDown className="size-5" />
      </a>
    </section>
  );
}
