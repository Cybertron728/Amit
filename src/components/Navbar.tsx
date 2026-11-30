import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { id: "hero", href: "#hero", label: "Home" },
  { id: "showreel", href: "#showreel", label: "Showreel" },
  { id: "portfolio", href: "#portfolio", label: "Portfolio" },
  { id: "services", href: "#services", label: "Services" },
  { id: "about", href: "#about", label: "About" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="font-heading text-2xl font-black tracking-tight text-foreground transition-colors hover:text-accent cursor-pointer"
        >
          Amit<span className="text-primary">.</span>
        </a>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Button
                key={link.href}
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className={
                  isActive
                    ? "text-foreground cursor-pointer"
                    : "text-muted-foreground hover:text-foreground cursor-pointer"
                }
                render={<a href={link.href} />}
              >
                {link.label}
              </Button>
            );
          })}
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden cursor-pointer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="border-b border-border bg-background/95 backdrop-blur-xl sm:hidden">
          <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <Button
                  key={link.href}
                  variant={isActive ? "secondary" : "ghost"}
                  className="justify-start text-base text-muted-foreground hover:text-foreground cursor-pointer"
                  onClick={() => setMobileOpen(false)}
                  render={<a href={link.href} />}
                >
                  {link.label}
                </Button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
