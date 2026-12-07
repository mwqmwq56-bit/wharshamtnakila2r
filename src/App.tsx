/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickContactHelper } from './components/QuickContactHelper';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { CoverageAreas } from './components/CoverageAreas';
import { PricingTransparency } from './components/PricingTransparency';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { FloatingContactButtons } from './components/FloatingContactButtons';

export default function App() {
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);

    const absoluteOgImage = `${window.location.origin}/og-cover.jpg`;
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', absoluteOgImage);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', absoluteOgImage);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans pb-16 sm:pb-0">
      {/* Top Bar Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Quick WhatsApp & Call Dispatch Helper */}
        <QuickContactHelper />

        {/* Services Bento Grid */}
        <Services />

        {/* How It Works */}
        <HowItWorks />

        {/* Coverage Areas & Car Brands */}
        <CoverageAreas />

        {/* Transparent Starting Rates */}
        <PricingTransparency />

        {/* Customer Proof & Real Stories */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Floating Contact Buttons (WhatsApp & Call) */}
      <FloatingContactButtons />
    </div>
  );
}
