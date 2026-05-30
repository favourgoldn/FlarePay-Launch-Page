/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from "./components/Header";
import { Hero, SocialProof } from "./components/Hero";
import { Problem, Solution, Benefits } from "./components/Features";
import { Showcase, HowItWorks } from "./components/Showcase";
import { LaunchOffer, Testimonials, FinalCTA } from "./components/Conversion";
import { Security, FAQ, Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-50 selection:bg-blue-500/30 selection:text-white">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Problem />
        <Solution />
        <Benefits />
        <Showcase />
        <HowItWorks />
        <LaunchOffer />
        <Testimonials />
        <Security />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
