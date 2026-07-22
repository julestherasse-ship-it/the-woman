import AnimatedSection from "@/components/ui/AnimatedSection";
import PremiumButton from "@/components/ui/PremiumButton";
import { siteConfig } from "@/data/site";

export default function Booking() {
  return (
    <AnimatedSection className="py-24 md:py-32 bg-ink">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-gold mb-6">
          Réservation
        </p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium text-off-white leading-[1.15]">
          Réservez votre moment
          <br />
          <span className="italic font-light">chez The Woman</span>
        </h2>
        <p className="mt-6 text-base sm:text-lg text-off-white/60 leading-relaxed max-w-xl mx-auto">
          Offrez-vous une expérience beauté pensée pour vous. Prenez rendez-vous
          en quelques clics et laissez-nous prendre soin de vous.
        </p>
        <div className="mt-10">
          <PremiumButton
            href={siteConfig.bookingUrl}
            variant="dark"
            size="lg"
            external
            className="bg-off-white text-ink border-off-white hover:bg-cream hover:border-cream"
          >
            Prendre rendez-vous
          </PremiumButton>
        </div>
      </div>
    </AnimatedSection>
  );
}
