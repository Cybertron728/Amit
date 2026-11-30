import { Building2, Check, Clapperboard, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { NumberTicker } from "@/components/ui/number-ticker";

const STATS = [
  { value: 48, suffix: "h", label: "Fast Turnaround" },
  { value: 4, suffix: "K", label: "Crisp Quality" },
  { value: 3, suffix: "", label: "Revisions Included" },
  { value: 100, suffix: "%", label: "Built for Retention" },
];

const SERVICES = [
  {
    icon: Building2,
    title: "Real Estate Reels",
    badge: "Property & Walkthroughs",
    description:
      "Cinematic property tours engineered with speed ramps, callout tracking, and clean color grading.",
    deliverables: [
      "Speed-ramped walkthrough pacing",
      "3D tracked property callouts",
      "Custom SFX & beat-synced cuts",
    ],
    featured: false,
  },
  {
    icon: Clapperboard,
    title: "UGC & Short-Form",
    badge: "Most Requested",
    description:
      "High-retention vertical edits built for Instagram Reels, TikTok, and YouTube Shorts.",
    deliverables: [
      "Hook-first pacing & kinetic captions",
      "Sound design & viral transitions",
      "Platform-ready 9:16 exports",
    ],
    featured: true,
  },
  {
    icon: Sparkles,
    title: "Motion Graphics & 3D",
    badge: "Brand & VFX",
    description:
      "Custom After Effects animations, UI/website reveals, object cleanup, and 3D camera composites.",
    deliverables: [
      "Custom vector & UI motion",
      "3D camera tracking & composites",
      "Seamless object & rig removal",
    ],
    featured: false,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Impact Stats Strip */}
        <BlurFade delay={0.1} inView>
          <div className="mb-20 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-md sm:grid-cols-4 sm:p-8">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center"
              >
                <div className="font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                  <NumberTicker value={stat.value} />
                  <span className="text-primary">{stat.suffix}</span>
                </div>
                <span className="mt-1 text-xs font-medium tracking-wider uppercase text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </BlurFade>

        {/* Services Header */}
        <BlurFade delay={0.15} inView>
          <div className="text-center">
            <Badge
              variant="secondary"
              className="mb-3 border border-accent/30 bg-secondary/70 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-secondary-foreground"
            >
              Services
            </Badge>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              What I Craft for You
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
              Tailored editing and motion packages built for creators, brands,
              and real estate teams.
            </p>
          </div>
        </BlurFade>

        {/* Services Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <BlurFade key={service.title} delay={0.1 * (index + 1)} inView>
                <Card
                  className={`relative flex h-full flex-col overflow-hidden border-border bg-card transition-colors ${
                    service.featured
                      ? "border-primary/40 shadow-xl shadow-primary/10"
                      : "hover:border-accent/40"
                  }`}
                >
                  <CardHeader className="gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-accent/30 bg-secondary/60 text-accent">
                        <Icon className="size-5" />
                      </div>
                      <Badge
                        variant={service.featured ? "default" : "secondary"}
                        className="text-[11px]"
                      >
                        {service.badge}
                      </Badge>
                    </div>
                    <CardTitle className="font-heading text-xl font-bold text-foreground">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col gap-4">
                    <Separator />
                    <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <Check className="size-4 shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="pt-2">
                    <Button
                      variant={service.featured ? "default" : "outline"}
                      className="w-full rounded-full font-semibold cursor-pointer"
                      render={<a href="#contact" />}
                    >
                      Inquire Now
                    </Button>
                  </CardFooter>

                  {service.featured && (
                    <BorderBeam
                      size={200}
                      duration={9}
                      colorFrom="#e11d48"
                      colorTo="#6366f1"
                    />
                  )}
                </Card>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
