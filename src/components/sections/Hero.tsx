import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import PremiumButton from "@/components/ui/PremiumButton";
import { siteConfig } from "@/data/site";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="accueil"
      className="relative h-screen min-h-[600px] max-h-[1100px] overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="The Woman — Institut de beauté haut de gamme à Mons"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xs font-medium tracking-[0.35em] uppercase text-gold-light mb-6"
        >
          Mons · Belgique
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium text-off-white tracking-tight"
        >
          The Woman
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-5 font-display text-xl sm:text-2xl md:text-3xl text-off-white/90 font-light italic"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mt-6 text-base sm:text-lg text-off-white/70 max-w-xl leading-relaxed"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <PremiumButton href={siteConfig.bookingUrl} variant="primary" size="lg" external>
            Réserver un soin
          </PremiumButton>
          <PremiumButton href="#univers" variant="ghost" size="lg">
            Découvrir l'univers
          </PremiumButton>
        </motion.div>
      </motion.div>

      <motion.a
        href="#univers"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-off-white/50 hover:text-off-white transition-colors"
        aria-label="Défiler vers le bas"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={28} strokeWidth={1} />
        </motion.div>
      </motion.a>
    </section>
  );
}
