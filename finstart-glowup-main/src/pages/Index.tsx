import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { TrustBadges } from "@/components/TrustBadges";
import { BenefitCards } from "@/components/BenefitCards";
import { HowItWorks } from "@/components/HowItWorks";
import { FAQ } from "@/components/FAQ";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { SeoHead } from "@/components/SeoHead";

const indexSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Finstart",
  "url": "https://finstart.nl",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://finstart.nl/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <SeoHead 
        title="Snel geld nodig? Ontvang binnen 24 uur tot €1.500 zonder BKR toetsing"
        description="Ontvang vandaag nog €100–€1.500 zonder BKR toetsing. Snelle online aanvraag, direct goedgekeurd binnen 24 uur."
        schema={indexSchema}
      />
      <Navigation />
      
      <Hero
        title="Geld nodig? Ontvang het binnen 24 uur"
        subtitle="€100 – €1.500 zonder BKR toetsing. Snel, simpel en betrouwbaar."
        ctaLink="/minilening"
      />

      <TrustBadges />

      <BenefitCards />

      <HowItWorks />

      <FAQ />

      <CTASection buttonLink="/minilening" />

      <Footer />
    </div>
  );
};

export default Index;
