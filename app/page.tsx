import AiGuide from "@/components/landing/AiGuide";
import CraftRibbon from "@/components/landing/CraftRibbon";
import FeaturedCrafts from "@/components/landing/FeaturedCrafts";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";
import ForArtisans from "@/components/landing/ForArtisans";
import ForBuyers from "@/components/landing/ForBuyers";
import Heritage from "@/components/landing/Heritage";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Languages from "@/components/landing/Languages";
import Navbar from "@/components/landing/Navbar";
import NoMiddlemen from "@/components/landing/NoMiddlemen";
import SignedInRedirect from "@/components/landing/SignedInRedirect";

export default function HomePage() {
  return (
    <div className="landing min-h-screen bg-landing-cream font-body text-landing-ink">
      <SignedInRedirect />
      <Navbar />
      <main id="main">
        <Hero />
        <CraftRibbon />
        <ForArtisans />
        <NoMiddlemen />
        <Heritage />
        <Languages />
        <AiGuide />
        <ForBuyers />
        <HowItWorks />
        <FeaturedCrafts />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
