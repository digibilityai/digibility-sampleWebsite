import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ModulesBand } from '../components/ModulesBand';
import { ProductTour } from '../components/ProductTour';
import { PersonasOutcomes } from '../components/PersonasOutcomes';
import { ComparisonTable } from '../components/ComparisonTable';
import { SocialProof } from '../components/SocialProof';
import { FreeToolsTeaser } from '../components/FreeToolsTeaser';
import { SecurityCompliance } from '../components/SecurityCompliance';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

export const Homepage = () => {
  return (
    <div className="App" data-testid="homepage">
      <Header />
      <Hero />
      <ModulesBand />
      <ProductTour />
      <PersonasOutcomes />
      <ComparisonTable />
      <SocialProof />
      <FreeToolsTeaser />
      <SecurityCompliance />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
};
