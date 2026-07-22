import { motion } from "framer-motion";
import { Star } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} étoiles sur 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className="text-gold fill-gold"
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <AnimatedSection className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Avis clients"
          title="Ce qu'elles en disent"
          subtitle="La confiance de nos clientes est notre plus belle récompense."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((review, i) => (
            <motion.blockquote
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-off-white p-8 md:p-10 flex flex-col"
            >
              <Stars count={review.rating} />
              <p className="mt-5 text-sm text-taupe-dark leading-relaxed flex-1 italic">
                « {review.text} »
              </p>
              <footer className="mt-6 pt-5 border-t border-sand">
                <cite className="font-display text-lg text-ink not-italic">
                  {review.name}
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
