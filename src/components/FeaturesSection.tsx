import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  CreditCard, 
  Building2, 
  Heart,
  Shield,
  Smartphone
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Hitta din cykel",
    description: "Interaktiv karta visar exakt var din cykel står. Enkelt att hitta och komma igång.",
    color: "text-primary"
  },
  {
    icon: CreditCard,
    title: "Smidig betalning",
    description: "Swish, kort, Apple Pay, Google Pay. Företag får kvitto med moms automatiskt.",
    color: "text-secondary"
  },
  {
    icon: Building2,
    title: "B2B-anpassad",
    description: "Företag kan köpa hela cykelrader och få momsavdragsgilla kvitton direkt.",
    color: "text-success"
  },
  {
    icon: Heart,
    title: "Enkel donation",
    description: "Privatpersoner kan enkelt donera extra pengar till Barncancerfonden.",
    color: "text-primary"
  },
  {
    icon: Shield,
    title: "Säker hantering",
    description: "Alla betalningar och donationer loggas säkert med fullständig spårbarhet.",
    color: "text-secondary"
  },
  {
    icon: Smartphone,
    title: "Mobiloptimerad",
    description: "Fungerar perfekt på alla enheter och kan laddas ner som app.",
    color: "text-success"
  }
];

export const FeaturesSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Allt du behöver för ett lyckat event
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Robust, skalbar plattform som hanterar allt från registrering till betalning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 bg-gradient-card border-0 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-muted flex items-center justify-center ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
            Kom igång nu
          </Button>
        </div>
      </div>
    </section>
  );
};