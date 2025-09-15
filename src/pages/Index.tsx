import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { BikeMapSection } from "@/components/BikeMapSection";
import { SponsorsSection } from "@/components/SponsorsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <FeaturesSection />
        <BikeMapSection />
        <SponsorsSection />
      </main>
    </div>
  );
};

export default Index;
