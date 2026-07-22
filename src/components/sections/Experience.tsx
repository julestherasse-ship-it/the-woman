import { motion } from "framer-motion";
import {
  Sparkles,
  Heart,
  Cpu,
  Leaf,
  Eye,
  UserCheck,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const pillars = [
  {
    icon: UserCheck,
    title: "Accueil personnalisé",
    text: "Chaque visite commence par une écoute attentive de vos besoins et envies.",
  },
  {
    icon: Sparkles,
    title: "Expertise reconnue",
    text: "Plus de 25 ans d'expérience en coiffure et des esthéticiennes spécialisées.",
  },
  {
    icon: Cpu,
    title: "Technologies modernes",
    text: "Laser, microneedling, Aquapeel — l'innovation au service de votre beauté.",
  },
  {
    icon: Leaf,
    title: "Ambiance apaisante",
    text: "Un cadre chic et chaleureux, pensé pour la détente et le lâcher-prise.",
  },
  {
    icon: Eye,
    title: "Résultats visibles",
    text: "Des protocoles ciblés pour des résultats concrets et durables.",
  },
  {
    icon: Heart,
    title: "Accompagnement sur mesure",
    text: "Chaque prestation est adaptée à votre peau, vos cheveux, votre personnalité.",
  },
];

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="py-24 md:py-32 bg-off-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="L'expérience"
          title="Ce qui fait la différence"
          subtitle="Chez The Woman, l'excellence se vit dans chaque détail — de l'accueil au résultat final."
        />

        <div className="mt-16 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center border border-gold/30 rounded-full group-hover:border-gold transition-colors duration-500">
                <pillar.icon
                  size={22}
                  strokeWidth={1.2}
                  className="text-gold"
                />
              </div>
              <h3 className="font-display text-xl text-ink mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-taupe leading-relaxed max-w-xs mx-auto">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
