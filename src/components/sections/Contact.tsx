import { MapPin, Phone, Mail, Clock } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import FacebookIcon from "@/components/ui/FacebookIcon";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import PremiumButton from "@/components/ui/PremiumButton";
import { siteConfig } from "@/data/site";

export default function Contact() {
  return (
    <AnimatedSection id="contact" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Nous trouver"
          subtitle="Chaussée du Roi Baudouin 71 — Mons. Parking privé de plus de 20 places."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <MapPin size={20} className="text-gold mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-taupe mb-1">Adresse</p>
                <p className="text-ink">{siteConfig.address.street}</p>
                <p className="text-ink">
                  {siteConfig.address.postalCode} {siteConfig.address.city},{" "}
                  {siteConfig.address.country}
                </p>
                <a
                  href={siteConfig.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-sm text-gold hover:text-gold-light transition-colors"
                >
                  Itinéraire →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone size={20} className="text-gold mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-taupe mb-1">Téléphone</p>
                <a
                  href={siteConfig.phoneHref}
                  className="text-ink hover:text-gold transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail size={20} className="text-gold mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-taupe mb-1">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-ink hover:text-gold transition-colors"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock size={20} className="text-gold mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-taupe mb-3">Horaires</p>
                <ul className="space-y-1.5 text-sm">
                  {siteConfig.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-8 max-w-xs">
                      <span className="text-taupe-dark">{h.day}</span>
                      <span className={h.hours === "Fermé" ? "text-taupe" : "text-ink"}>
                        {h.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-ink/15 hover:border-gold hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-ink/15 hover:border-gold hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-[18px] h-[18px]" />
              </a>
            </div>

            <PremiumButton href={siteConfig.bookingUrl} variant="primary" size="md" external>
              Réserver un soin
            </PremiumButton>
          </div>

          <div className="aspect-square lg:aspect-auto lg:min-h-[480px] overflow-hidden border border-sand">
            <iframe
              title="Carte Google Maps — The Woman Mons"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2531.847!2d3.9498!3d50.4542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c2397c8c8c8c8d%3A0x0!2sChauss%C3%A9e%20du%20Roi%20Baudouin%2071%2C%207030%20Mons!5e0!3m2!1sfr!2sbe!4v1700000000000!5m2!1sfr!2sbe"
              className="w-full h-full min-h-[300px] lg:min-h-[480px] grayscale-[30%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
