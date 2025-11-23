import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Ruler, Layers, Building2 } from "lucide-react";
import { Apartment } from "@/lib/data";

interface FloorPlanDialogProps {
  apartment: Apartment;
  trigger?: React.ReactNode;
}

export function FloorPlanDialog({ apartment, trigger }: FloorPlanDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-none group-hover:bg-primary transition-colors">
            Voir le plan <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl bg-white border-none overflow-hidden p-0 sm:max-h-[90vh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          {/* Image Section */}
          <div className="relative bg-gray-100 h-64 lg:h-full min-h-[300px] p-6 flex items-center justify-center">
            <img
              src={apartment.image}
              alt={`Plan ${apartment.type}`}
              className="w-full h-full object-contain mix-blend-multiply"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-mono text-secondary border border-secondary/10">
              Illustration non contractuelle
            </div>
          </div>

          {/* Info Section */}
          <div className="p-8 flex flex-col h-full overflow-y-auto">
            <DialogHeader className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase rounded-full">
                  Bloc {apartment.bloc}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold tracking-wider uppercase rounded-full">
                  {apartment.floor}
                </span>
              </div>
              <DialogTitle className="text-3xl font-serif text-secondary mb-2">
                Appartement Type {apartment.type}
              </DialogTitle>
              <DialogDescription className="text-lg font-medium text-primary">
                Surface Totale: {apartment.surface}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 flex-grow">
              <p className="text-gray-600 leading-relaxed">
                {apartment.description}
                <br/><br/>
                Cet appartement a été conçu pour maximiser l'espace et la lumière naturelle. 
                Les finitions sont de haute qualité, incluant du carrelage d'importation, 
                une cuisine équipée moderne et des sanitaires de premier choix.
              </p>

              <div className="bg-[#FDFBF7] p-6 rounded-lg border border-primary/10">
                <h4 className="font-serif font-bold text-secondary mb-4">Caractéristiques</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {apartment.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    Chauffage Central
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    Climatisation
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg font-serif"
                onClick={() => {
                   // Close dialog logic usually handled by DialogPrimitive but here we just want to scroll to contact
                   document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Je suis intéressé
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
