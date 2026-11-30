import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ShowreelSection } from "@/components/ShowreelSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ScrollDoodle } from "@/components/ScrollDoodle";

export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <ScrollDoodle />
      <main>
        <HeroSection />
        <ShowreelSection />
        <PortfolioSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <footer className="border-t border-border bg-background py-8 text-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Amit. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
