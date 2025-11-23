import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ResidenceInfo } from "@/components/sections/ResidenceInfo";
import { ApartmentCatalogue } from "@/components/sections/ApartmentCatalogue";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <ResidenceInfo />
      <ApartmentCatalogue />
      <Contact />
      <Footer />
    </div>
  );
}
