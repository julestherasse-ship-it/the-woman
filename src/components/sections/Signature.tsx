import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Signature() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <AnimatedSection className="relative py-0">
      <div ref={ref} className="relative h-[70vh] min-h-[500px] max-h-[800px] overflow-hidden">
        <motion.div style={{ scale }} className="absolute inset-0">
          <img
            src="/images/signature.jpg"
            alt="The Woman — parenthèse de luxe à Mons"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-ink/45" />
        </motion.div>

        <div className="relative z-10 h-full flex items-center justify-center px-5">
          <div className="text-center max-w-4xl">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-light mb-6">
              The Woman
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-off-white leading-[1.1]">
              Une parenthèse de luxe
              <br />
              <span className="italic font-light">au cœur de Mons</span>
            </h2>
            <p className="mt-8 text-base sm:text-lg text-off-white/70 max-w-2xl mx-auto leading-relaxed">
              Cabines équipées des dernières innovations — hydrojet, infrarouge,
              douche hammam — dans un confort absolu. Parking sécurisé, espace
              repas et working : tout a été pensé pour que vous ne pensiez
              qu'à vous.
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
