import { useState } from "react";
import { HelmetProvider, Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TripPlannerForm, { TripPlan } from "@/components/TripPlannerForm";
import TripItinerary from "@/components/TripItinerary";
import TestimonialsSection from "@/components/TestimonialsSection";
import FloatingOrbs from "@/components/FloatingOrbs";
import Footer from "@/components/Footer";

const Index = () => {
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <HelmetProvider>
      <Helmet>
        <title>TripAI - AI-Powered Travel Planning | Create Your Perfect Adventure</title>
        <meta
          name="description"
          content="Experience intelligent travel itineraries crafted by AI. Tell us your destination, interests, and budget — we'll create your perfect adventure with personalized day-by-day plans."
        />
        <meta name="keywords" content="AI travel planner, trip planning, travel itinerary, AI vacation planner, smart travel" />
      </Helmet>

      <div className="min-h-screen relative overflow-hidden">
        <FloatingOrbs />
        <Header />

        <main>
          <HeroSection />
          <FeaturesSection />
          <HowItWorksSection />
          <TripPlannerForm
            onPlanGenerated={setTripPlan}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
          <TripItinerary plan={tripPlan} />
          <TestimonialsSection />
        </main>

        <Footer />
      </div>
    </HelmetProvider>
  );
};

export default Index;
