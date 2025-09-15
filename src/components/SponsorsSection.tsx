import { Card } from "@/components/ui/card";

// Placeholder sponsor data - will be managed through admin panel
const sponsors = [
  { name: "Huvudsponsor", level: "gold", logo: "🏢" },
  { name: "Premium Partner", level: "silver", logo: "🏭" },
  { name: "Teknikpartner", level: "bronze", logo: "💻" },
  { name: "Lokalpartner", level: "bronze", logo: "🏪" },
];

export const SponsorsSection = () => {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Tack till våra fantastiska sponsorer
          </h2>
          <p className="text-muted-foreground">
            Tillsammans gör vi skillnad för barncancerforskningen
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {sponsors.map((sponsor, index) => (
            <Card 
              key={index}
              className={`p-6 bg-gradient-card border-0 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105 ${
                sponsor.level === 'gold' ? 'ring-2 ring-secondary/20' : 
                sponsor.level === 'silver' ? 'ring-1 ring-muted' : ''
              }`}
            >
              <div className="text-center space-y-3">
                <div className="text-4xl">{sponsor.logo}</div>
                <h3 className="font-semibold text-sm">{sponsor.name}</h3>
                <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                  sponsor.level === 'gold' ? 'bg-secondary/10 text-secondary' :
                  sponsor.level === 'silver' ? 'bg-muted text-muted-foreground' :
                  'bg-primary/10 text-primary'
                }`}>
                  {sponsor.level.charAt(0).toUpperCase() + sponsor.level.slice(1)}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Vill ditt företag bli sponsor? Kontakta oss för mer information.
          </p>
        </div>
      </div>
    </section>
  );
};