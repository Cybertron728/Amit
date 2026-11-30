import { Film, Home } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { CAPABILITIES, TECHNICAL_ARSENAL } from "@/data/portfolio";

const FEATURE_CARDS = [
  {
    icon: Film,
    title: "Visual Storytelling",
    description:
      "My journey began with YouTube content creation, evolving into a passion for crafting narratives that engage and retain audiences.",
  },
  {
    icon: Home,
    title: "Niche Expertise",
    description:
      "Specialized in high-end Real Estate walkthroughs and fast-paced UGC/Short-form content designed for viral growth.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Refactored Feature Cards */}
          <div className="flex flex-col gap-6">
            <BlurFade delay={0.1} inView>
              <Badge
                variant="secondary"
                className="mb-3 w-fit border border-accent/30 bg-secondary/70 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-secondary-foreground"
              >
                About Amit
              </Badge>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                The Designer Behind the Screen
              </h2>
            </BlurFade>

            <div className="flex flex-col gap-4">
              {FEATURE_CARDS.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <BlurFade key={feature.title} delay={0.15 + index * 0.1} inView>
                    <Card className="group relative overflow-hidden border-border bg-card/90 transition-colors hover:border-accent/40">
                      <CardHeader className="flex flex-row items-start gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-secondary/60 text-accent">
                          <Icon className="size-6" />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <CardTitle className="font-heading text-xl font-bold text-foreground">
                            {feature.title}
                          </CardTitle>
                          <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                            {feature.description}
                          </CardDescription>
                        </div>
                      </CardHeader>
                    </Card>
                  </BlurFade>
                );
              })}
            </div>
          </div>

          {/* Right Column: Technical Arsenal Card with BorderBeam */}
          <BlurFade delay={0.25} inView>
            <Card className="relative overflow-hidden border-border bg-card shadow-2xl">
              <CardHeader>
                <CardTitle className="font-heading text-2xl font-bold text-foreground">
                  Technical Arsenal
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Industry-standard tools for precision editing, compositing,
                  and color grading.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                  {TECHNICAL_ARSENAL.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center gap-3 rounded-xl border border-border bg-background/70 p-4 transition-colors hover:border-primary/40"
                    >
                      <span
                        className={`font-heading text-lg font-black ${tool.colorClass}`}
                      >
                        {tool.abbr}
                      </span>
                      <span className="text-sm font-semibold text-foreground">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="flex flex-col gap-3">
                  <span className="text-xs font-bold tracking-wider uppercase text-muted-foreground">
                    Capabilities
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CAPABILITIES.map((cap) => (
                      <Badge
                        key={cap}
                        variant="secondary"
                        className="border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {cap}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>

              <BorderBeam
                size={220}
                duration={12}
                colorFrom="#6366f1"
                colorTo="#e11d48"
              />
            </Card>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
