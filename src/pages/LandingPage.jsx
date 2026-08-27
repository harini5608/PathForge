import React from "react";
import Hero from "../components/landing/Hero.jsx";
import StatsBar from "../components/landing/StatsBar.jsx";
import HowItWorks from "../components/landing/HowItWorks.jsx";
import DemoPersonas from "../components/landing/DemoPersonas.jsx";
import FeatureGrid from "../components/landing/FeatureGrid.jsx";
import FAQ from "../components/landing/FAQ.jsx";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <HowItWorks />
      <DemoPersonas />
      <FeatureGrid />
      <FAQ />
    </>
  );
}
