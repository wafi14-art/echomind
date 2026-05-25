import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MetricsStrip from '@/components/MetricsStrip';
import ScannerShowcase from '@/components/ScannerShowcase';
import WorkflowTimeline from '@/components/WorkflowTimeline';
import Features from '@/components/Features';
import DashboardMockup from '@/components/DashboardMockup';
import Stats from '@/components/Stats';
import ROICalculator from '@/components/ROICalculator';
import EnterpriseTrust from '@/components/EnterpriseTrust';
import Testimonials from '@/components/Testimonials';
import LiveFeed from '@/components/LiveFeed';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-[#000] text-white relative">
        {/* Sleek Hero Section */}
        <Hero />
        
        {/* Enterprise Metrics Strip */}
        <MetricsStrip />
        
        {/* Live AI system telemetry log feed */}
        <LiveFeed />
        
        {/* primary "wow factor" 1: AI Scanner Showcase */}
        <ScannerShowcase />

        {/* How EcoMind AI Works Timeline */}
        <WorkflowTimeline />

        {/* Modular Feature/Service Cards */}
        <Features />

        {/* Dashboard Showcase Mockup */}
        <DashboardMockup />

        {/* Corporate Trust Badge & Certifications */}
        <EnterpriseTrust />

        {/* Sustainability Statistics */}
        <Stats />

        {/* Environmental ROI Calculator */}
        <ROICalculator />

        {/* User Testimonials Grid */}
        <Testimonials />

        {/* High-conversion final CTA */}
        <CTA />
      </main>
      <Footer />
    </>
  );
}
