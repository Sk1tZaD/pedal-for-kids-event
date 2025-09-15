import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, MapPin, CreditCard } from "lucide-react";
import heroImage from "@/assets/hero-cycling.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Charity cycling event with stationary bikes"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background/40 to-background/80" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold">
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                Cykla för en bättre framtid
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Delta i vårt stora cykelevent och hjälp Barncancerfonden att rädda liv. 
              Varje pedaltramp räknas!
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
              <Play className="w-5 h-5 mr-2" />
              Börja cykla nu
            </Button>
            <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5">
              <MapPin className="w-5 h-5 mr-2" />
              Hitta min cykel
            </Button>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
            <Card className="p-6 bg-gradient-card border-0 shadow-md">
              <div className="text-2xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Cyklar redo</div>
            </Card>
            <Card className="p-6 bg-gradient-card border-0 shadow-md">
              <div className="text-2xl font-bold text-secondary">50+</div>
              <div className="text-sm text-muted-foreground">Företag deltar</div>
            </Card>
            <Card className="p-6 bg-gradient-card border-0 shadow-md">
              <div className="text-2xl font-bold text-success">1M kr</div>
              <div className="text-sm text-muted-foreground">Insamlingsmål</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};