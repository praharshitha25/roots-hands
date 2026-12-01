import CraftRibbon from "@/components/landing/CraftRibbon";
import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import SignedInRedirect from "@/components/landing/SignedInRedirect";

export default function HomePage() {
  return (
    <div className="landing min-h-screen bg-landing-cream font-body text-landing-ink">
      <SignedInRedirect />
      <Navbar />
      <main id="main">
        <Hero />
        <CraftRibbon />
      </main>
    </div>
  );
}
