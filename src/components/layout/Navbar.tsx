import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import PremiumButton from "@/components/ui/PremiumButton";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "glass-nav py-3" : "bg-transparent py-5 md:py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <a href="#" className="group">
            <span
              className={cn(
                "font-display text-2xl md:text-3xl font-medium tracking-wide transition-colors",
                scrolled ? "text-ink" : "text-off-white"
              )}
            >
              The Woman
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-300 hover:text-gold",
                  scrolled ? "text-taupe-dark" : "text-off-white/85"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <PremiumButton
              href={siteConfig.bookingUrl}
              variant={scrolled ? "primary" : "ghost"}
              size="sm"
              external
            >
              Réserver
            </PremiumButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={cn(
              "lg:hidden p-2 transition-colors",
              scrolled ? "text-ink" : "text-off-white"
            )}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-off-white lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {siteConfig.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-display text-3xl text-ink hover:text-gold transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <PremiumButton
                href={siteConfig.bookingUrl}
                variant="primary"
                size="lg"
                external
              >
                Réserver un soin
              </PremiumButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
