import { motion } from "framer-motion";
import interiorImage from "@assets/generated_images/luxury_apartment_living_room_interior.png";
import detailImage from "@assets/generated_images/close_up_of_modern_building_facade_details.png";
import { Check } from "lucide-react";

export function ResidenceInfo() {
  const features = [
    "Architecture Contemporaine",
    "Matériaux Haut de Gamme",
    "Sécurité 24/7 & Parking",
    "Espaces Verts Aménagés",
    "Proximité Commodités",
    "Vues Dégagées"
  ];

  return (
    <section id="residence" className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images Composition */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] w-full max-w-md ml-auto relative z-10">
              <img 
                src={interiorImage} 
                alt="Intérieur Appartement" 
                className="w-full h-full object-cover shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 w-2/3 aspect-video z-20 hidden md:block">
              <img 
                src={detailImage} 
                alt="Détail Façade" 
                className="w-full h-full object-cover shadow-xl border-8 border-white"
              />
            </div>
            <div className="absolute top-10 -right-10 w-64 h-64 bg-primary/10 -z-10 rounded-full blur-3xl" />
          </motion.div>

          {/* Text Content */}
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h4 className="text-primary font-medium tracking-widest uppercase mb-4">Le Projet</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-8 leading-tight">
              Une nouvelle vision du <br />
              <span className="italic text-primary">confort moderne</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              La Résidence Les Dunes incarne l'élégance et la sérénité au cœur de Chéraga. 
              Pensée pour offrir un cadre de vie exceptionnel, chaque détail a été soigneusement 
              étudié pour répondre aux exigences les plus élevées en matière de confort et d'esthétique.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-secondary font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
