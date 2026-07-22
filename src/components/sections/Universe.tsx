import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Universe() {
  return (
    <AnimatedSection id="univers" className="py-24 md:py-32 bg-off-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Notre univers"
              title="Plus qu'un institut, une expérience à vivre"
              align="left"
            />
            <div className="mt-8 space-y-5 text-taupe leading-relaxed">
              <p>
                Pensé par des femmes, pour les femmes. The Woman est un sanctuaire
                de beauté où chaque détail a été imaginé pour vous offrir calme,
                excellence et attention personnalisée.
              </p>
              <p>
                Forte de plus de 25 ans d'expertise en coiffure et entourée
                d'esthéticiennes spécialisées, notre équipe vous accueille dans
                un espace chic et chaleureux, entièrement dédié à votre
                bien-être.
              </p>
              <p>
                Ici, votre temps est précieux. Coiffure, soins du visage,
                technologies esthétiques, head spa japonais — tout se vit en
                toute sérénité, sans courir, dans un cadre d'exception au cœur
                de Mons.
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative group">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="/images/universe.jpg"
                alt="Univers The Woman — institut beauté premium Mons"
                className="w-full h-full object-cover image-zoom"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-gold/30 hidden md:block" />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
