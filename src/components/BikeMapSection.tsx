import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Building2 } from "lucide-react";

export const BikeMapSection = () => {
  // Mock data for bike layout - will be dynamic from admin panel
  const bikeRows = [
    { id: 1, name: "Rad A", bikes: 20, company: "TechCorp AB", status: "booked" },
    { id: 2, name: "Rad B", bikes: 20, company: null, status: "available" },
    { id: 3, name: "Rad C", bikes: 25, company: "Innovation Labs", status: "booked" },
    { id: 4, name: "Rad D", bikes: 15, company: null, status: "available" },
    { id: 5, name: "Rad E", bikes: 30, company: "StartupHub", status: "booked" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'booked': return 'bg-primary/10 text-primary border-primary/20';
      case 'available': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'booked': return 'Bokad';
      case 'available': return 'Tillgänglig';
      default: return 'Okänd';
    }
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hitta din cykel på kartan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Interaktiv översikt av alla cykelplatser. Klicka för att se detaljerad information.
          </p>
        </div>

        {/* Map placeholder */}
        <Card className="p-8 mb-8 bg-gradient-card border-0 shadow-lg">
          <div className="aspect-video bg-muted/50 rounded-xl flex items-center justify-center border-2 border-dashed border-border">
            <div className="text-center space-y-2">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">
                Interaktiv karta kommer här
              </p>
              <p className="text-sm text-muted-foreground">
                Klickbar ritning med alla cykelpositioner
              </p>
            </div>
          </div>
        </Card>

        {/* Bike rows overview */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Cykelrader och bokningar
          </h3>
          
          <div className="grid gap-4">
            {bikeRows.map((row) => (
              <Card key={row.id} className="p-4 bg-gradient-card border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-lg font-semibold">{row.name}</div>
                    <Badge variant="outline" className="text-xs">
                      {row.bikes} cyklar
                    </Badge>
                    <Badge className={getStatusColor(row.status)}>
                      {getStatusText(row.status)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {row.company && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="w-4 h-4" />
                        {row.company}
                      </div>
                    )}
                    <Button size="sm" variant="outline">
                      Se på karta
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
            <MapPin className="w-5 h-5 mr-2" />
            Öppna fullskärmskarta
          </Button>
        </div>
      </div>
    </section>
  );
};