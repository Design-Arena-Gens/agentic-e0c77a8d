import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { FeaturesShowcase } from "@/components/features-showcase";
import { WorkflowTimeline } from "@/components/workflow-timeline";
import { IntegrationsGrid } from "@/components/integrations-grid";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaPanel } from "@/components/cta-panel";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Hero />
        <FeaturesShowcase />
        <WorkflowTimeline />
        <IntegrationsGrid />
        <TestimonialsCarousel />
        <FaqAccordion />
        <CtaPanel />
      </main>
      <Footer />
    </div>
  );
}
