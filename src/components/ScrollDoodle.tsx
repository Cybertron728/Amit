import { useEffect, useState } from "react";
import { Clapperboard, Scissors, Video } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

const SECTION_STATE: {
  id: string;
  text: string;
  prop: "video" | "scissors" | "clapper";
}[] = [
  { id: "hero", text: "Hey, I'm Amit!", prop: "clapper" },
  { id: "showreel", text: "Watch the reel", prop: "video" },
  { id: "portfolio", text: "Hover to preview", prop: "scissors" },
  { id: "services", text: "Let's build together", prop: "clapper" },
  { id: "about", text: "Behind the edits", prop: "scissors" },
  { id: "contact", text: "Say hi!", prop: "video" },
];

function HandPropIcon({ prop }: { prop: "video" | "scissors" | "clapper" }) {
  if (prop === "scissors") return <Scissors className="size-3.5 text-primary" />;
  if (prop === "clapper")
    return <Clapperboard className="size-3.5 text-accent" />;
  return <Video className="size-3.5 text-primary" />;
}

export function ScrollDoodle() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    mass: 0.6,
  });

  // Glide left-to-right across the bottom as the user scrolls
  const x = useTransform(smoothProgress, [0, 1], ["4vw", "78vw"]);
  const walkY = useTransform(
    smoothProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [0, -10, 0, -12, 0, -6]
  );
  const walkRotate = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [-6, 6, -5, 6, 0]
  );

  const [activeState, setActiveState] = useState(SECTION_STATE[0]);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const sections = SECTION_STATE.map((item) => ({
      el: document.getElementById(item.id),
      item,
    })).filter(
      (
        entry
      ): entry is { el: HTMLElement; item: (typeof SECTION_STATE)[number] } =>
        entry.el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = SECTION_STATE.find(
              (item) => item.id === entry.target.id
            );
            if (match) setActiveState(match);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="pointer-events-none fixed bottom-3 left-0 z-40 block sm:bottom-4"
      aria-hidden="true"
    >
      <motion.div style={{ x, y: walkY, rotate: walkRotate }}>
        <motion.a
          href="#contact"
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 18,
            delay: 0.3,
          }}
          whileHover={{ scale: 1.1, y: -4 }}
          whileTap={{ scale: 0.94 }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          className="pointer-events-auto group relative flex flex-col items-center cursor-pointer select-none"
          title="Jump to Contact"
        >
          <span className="mb-1 rounded-full border border-border bg-card/90 px-2 py-0.5 text-[9px] font-semibold tracking-wide text-foreground shadow-lg backdrop-blur-md transition-colors group-hover:border-primary/50 group-hover:text-primary sm:mb-1.5 sm:px-2.5 sm:text-[10px]">
            {isHovered ? "Ready to cut!" : activeState.text}
          </span>

          <div className="relative">
            <img
              src="/amit-doodle.webp"
              alt="Amit avatar"
              className="size-11 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] sm:size-16"
              draggable={false}
            />

            {/* Interactive prop badge */}
            <motion.div
              animate={
                isHovered
                  ? { rotate: [0, -22, 12, -16, 0], scale: 1.18 }
                  : { rotate: [-6, 6, -6], scale: 1 }
              }
              transition={
                isHovered
                  ? { duration: 0.5, ease: "easeInOut" }
                  : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute -right-1 -bottom-0.5 flex size-5 items-center justify-center rounded-full border border-primary/40 bg-card/95 shadow-lg shadow-primary/20 backdrop-blur-md sm:size-7"
            >
              <HandPropIcon prop={isHovered ? "scissors" : activeState.prop} />
            </motion.div>
          </div>
        </motion.a>
      </motion.div>
    </div>
  );
}
