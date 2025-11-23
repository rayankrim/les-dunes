import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/modern_luxury_residence_exterior_in_algeria.png";

export function Hero() {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Résidence Les Dunes Exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-4 text-primary-foreground/90">
            Bienvenue à Chéraga
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 tracking-tight">
            Résidence <br className="md:hidden" />
            <span className="text-primary">Les Dunes</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-gray-200 font-light">
            L'alliance parfaite entre architecture moderne et confort absolu. 
            Découvrez votre futur chez-vous dans un cadre d'exception.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white rounded-none px-8 py-6 text-lg font-serif"
              onClick={() => document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Voir les Appartements
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-transparent border-white text-white hover:bg-white hover:text-secondary rounded-none px-8 py-6 text-lg font-serif"
              onClick={() => document.getElementById('residence')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Découvrir le Projet
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-[1px] h-12 bg-white/50 mx-auto" />
        <span className="text-xs uppercase tracking-widest text-white/70 mt-2 block">Scroll</span>
      </motion.div>
    </div>
  );
}
