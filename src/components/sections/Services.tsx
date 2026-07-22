import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import PremiumButton from "@/components/ui/PremiumButton";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export default function Services() {
  return (
    <AnimatedSection id="prestations" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Prestations"
          title="L'art du soin, dans toute sa dimension"
          subtitle="Neuf univers de beauté réunis sous un même toit, pour une expérience complète et sur mesure."
        />

        <div className="mt-16 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group bg-off-white overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={`${service.title} — The Woman Mons`}
                  className="w-full h-full object-cover image-zoom"
                  loading="lazy"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-2xl text-ink mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-taupe leading-relaxed mb-6">
                  {service.description}
                </p>
                <PremiumButton
                  href={siteConfig.bookingUrl}
                  variant="secondary"
                  size="sm"
                  external
                  className="group-hover:bg-ink group-hover:text-off-white group-hover:border-ink"
                >
                  Découvrir
                </PremiumButton>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
