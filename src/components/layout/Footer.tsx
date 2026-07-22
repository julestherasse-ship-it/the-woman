import { MapPin, Phone, Mail } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import FacebookIcon from "@/components/ui/FacebookIcon";
import { siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-off-white/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <p className="font-display text-3xl text-off-white mb-4">The Woman</p>
            <p className="text-sm leading-relaxed max-w-xs">
              Institut de beauté, bien-être et coiffure haut de gamme à Mons.
              Plus qu'un institut, une expérience à vivre.
            </p>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gold mb-5">
              Contact
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" strokeWidth={1.5} />
                <a href={siteConfig.phoneHref} className="hover:text-off-white transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" strokeWidth={1.5} />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-off-white transition-colors">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gold mb-5">
              Horaires
            </p>
            <ul className="space-y-2 text-sm">
              {siteConfig.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className={h.hours === "Fermé" ? "text-taupe" : ""}>
                    {h.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-off-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-off-white/40">
            © {new Date().getFullYear()} The Woman — Institut de beauté Mons
          </p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-off-white/50 hover:text-gold transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-[18px] h-[18px]" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-off-white/50 hover:text-gold transition-colors"
              aria-label="Facebook"
            >
              <FacebookIcon className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
