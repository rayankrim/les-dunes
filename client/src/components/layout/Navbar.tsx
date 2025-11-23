import { Link } from "wouter";
import { Menu, X, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Accueil", href: "/" },
    { name: "La Résidence", href: "#residence" },
    { name: "Appartements", href: "#catalogue" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-primary/10">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="text-2xl font-serif font-bold text-primary tracking-wide">
            LES DUNES<span className="text-secondary text-sm block font-sans font-light tracking-widest">RESIDENCE</span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-secondary hover:text-primary transition-colors uppercase tracking-wider"
            >
              {item.name}
            </a>
          ))}
          <Button 
            onClick={scrollToContact}
            className="bg-primary text-white hover:bg-primary/90 rounded-none px-6 font-serif"
          >
            Réserver
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-secondary" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-[#FDFBF7]">
              <div className="flex flex-col gap-8 mt-10">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-xl font-serif font-medium text-secondary hover:text-primary transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
                <Button 
                  onClick={scrollToContact}
                  className="w-full bg-primary text-white hover:bg-primary/90 rounded-none mt-4"
                >
                  Réserver Maintenant
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
