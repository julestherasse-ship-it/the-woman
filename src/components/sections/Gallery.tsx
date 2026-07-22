import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { galleryImages } from "@/data/gallery";

export default function Gallery() {
  return (
    <AnimatedSection id="galerie" className="py-24 md:py-32 bg-off-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Galerie"
          title="Un lieu d'exception"
          subtitle="Découvrez l'univers The Woman à travers nos espaces, nos soins et notre ambiance."
        />

        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-6 space-y-5 md:space-y-6">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="break-inside-avoid group relative overflow-hidden"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover image-zoom"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
