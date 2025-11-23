import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-primary">LES DUNES</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Une résidence d'exception à Chéraga, alliant modernité, confort et sécurité pour un cadre de vie privilégié.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-serif font-medium mb-6">Contactez-nous</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-300 hover:text-primary transition-colors">
                <MapPin className="w-5 h-5 mt-1 shrink-0 text-primary" />
                <span>Chéraga, Alger, Algérie</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors">
                <Phone className="w-5 h-5 text-primary" />
                <span>+213 (0) 550 00 00 00</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors">
                <Mail className="w-5 h-5 text-primary" />
                <span>contact@lesdunes-residence.dz</span>
              </div>
            </div>
          </div>

          {/* Social & Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-serif font-medium mb-6">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Résidence Les Dunes. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
