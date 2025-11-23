import { useState } from "react";
import { motion } from "framer-motion";
import { apartments } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Ruler, Layers } from "lucide-react";
import { FloorPlanDialog } from "./FloorPlanDialog";

export function ApartmentCatalogue() {
  const [activeType, setActiveType] = useState<string>("all");

  const filteredApartments = activeType === "all" 
    ? apartments 
    : apartments.filter(apt => apt.type === activeType);

  return (
    <section id="catalogue" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h4 className="text-primary font-medium tracking-widest uppercase mb-4">Catalogue</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
            Nos Appartements
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez nos différentes typologies d'appartements, du F2 fonctionnel au somptueux Attique.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full mb-12" onValueChange={setActiveType}>
          <div className="flex justify-center mb-10">
            <TabsList className="bg-white p-1 border shadow-sm rounded-full">
              <TabsTrigger value="all" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Tout</TabsTrigger>
              <TabsTrigger value="F2" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">F2</TabsTrigger>
              <TabsTrigger value="F3" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">F3</TabsTrigger>
              <TabsTrigger value="F4" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">F4</TabsTrigger>
              <TabsTrigger value="Attique" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Attique</TabsTrigger>
            </TabsList>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredApartments.map((apt) => (
              <motion.div
                key={apt.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group h-full flex flex-col bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <img 
                      src={apt.image} 
                      alt={`Plan ${apt.type}`} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-secondary text-white hover:bg-secondary px-3 py-1 rounded-none text-sm font-serif">
                        {apt.type}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-2xl font-serif text-secondary">
                        Type {apt.type}
                      </CardTitle>
                      <span className="text-primary font-bold text-xl">{apt.surface}</span>
                    </div>
                    <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">Bloc {apt.bloc}</p>
                  </CardHeader>
                  
                  <CardContent className="flex-grow">
                    <p className="text-gray-600 mb-6 text-sm leading-relaxed line-clamp-2">
                      {apt.description}
                    </p>
                    
                    <div className="space-y-3 text-sm text-gray-500">
                      <div className="flex items-center gap-3">
                        <Layers className="w-4 h-4 text-primary" />
                        <span>{apt.floor}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Ruler className="w-4 h-4 text-primary" />
                        <span>{apt.surface} Habitable</span>
                      </div>
                    </div>
                  </CardContent>
                  
                  <CardFooter className="pt-2 pb-6">
                    <FloorPlanDialog 
                      apartment={apt} 
                      trigger={
                        <Button className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-none group-hover:bg-primary transition-colors">
                          Voir le plan <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      }
                    />
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
}
