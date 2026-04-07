import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { WHATSAPP_PRIMARY, WHATSAPP_SECONDARY } from "@/constants/menuData";
import logoImg from "@/assets/jour-nuit-logo.png";

const hours = [
  { day: "Lundi – Vendredi", time: "09h00 – 23h00" },
  { day: "Samedi", time: "09h00 – 00h00" },
  { day: "Dimanche", time: "10h00 – 23h00" },
];

const quickLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "Menu Complet", href: "#menu" },
  { label: "Notre Ambiance", href: "#atmosphere" },
  { label: "Contact", href: "#contact" },
];

export default function ContactFooter() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappLink1 = `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(
    "Bonjour Samarkand! Je voudrais passer une commande. 🍽️"
  )}`;
  const whatsappLink2 = `https://wa.me/${WHATSAPP_SECONDARY}?text=${encodeURIComponent(
    "Bonjour Samarkand! Je voudrais passer une commande. 🍽️"
  )}`;

  return (
    <footer id="contact" className="bg-brand-black relative overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      {/* Decorative bg */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,_rgba(139,0,0,0.12)_0%,_transparent_60%)]" />

      {/* Main footer content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img
                src={logoImg}
                alt="Snack Jour & Nuit"
                className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(245,166,35,0.3)]"
              />
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-6">
              Snack Jour & Nuit — Tacos, Pizza, Pasticcio, Sandwiches et bien plus. 
              Qualité et fraîcheur garanties chaque jour — Tan Tan.
            </p>
            {/* WhatsApp CTAs */}
            <div className="flex flex-col gap-3">
              <a
                href={whatsappLink1}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366] border border-[#25D366]/30 hover:border-[#25D366] text-[#25D366] hover:text-white font-medium text-sm px-4 py-2.5 rounded-full transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                0651 668 066
              </a>
              <a
                href={whatsappLink2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366] border border-[#25D366]/30 hover:border-[#25D366] text-[#25D366] hover:text-white font-medium text-sm px-4 py-2.5 rounded-full transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                0687 012 067
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-5">Liens Rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleScroll(link.href)}
                    className="text-white/55 hover:text-brand-gold text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/40 group-hover:bg-brand-gold transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-5 flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-gold" />
              Horaires d'Ouverture
            </h4>
            <div className="space-y-3">
              {hours.map((h) => (
                <div key={h.day} className="flex flex-col gap-0.5">
                  <span className="text-white/70 text-sm font-medium">{h.day}</span>
                  <span className="text-brand-gold text-sm font-semibold">{h.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 bg-[#25D366]/10 border border-[#25D366]/20 rounded-xl px-4 py-3">
              <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse flex-shrink-0" />
              <span className="text-[#25D366] text-xs font-medium">Ouvert maintenant!</span>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-5 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-gold" />
              Notre Adresse
            </h4>

            {/* Address card */}
            <div className="bg-brand-charcoal-light border border-white/5 rounded-2xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-red/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-brand-red" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium leading-snug">Avenue Hassan II</p>
                  <p className="text-white/55 text-xs mt-1 leading-relaxed">
                    En face de la station Gazoual / Berka
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps iframe */}
            <div className="rounded-2xl overflow-hidden border border-white/8 mb-4" style={{ height: "180px" }}>
              <iframe
                title="Samarkand Snack - Avenue Hassan II"
                src="https://maps.google.com/maps?q=Avenue+Hassan+II+Berrechid+Maroc&output=embed&z=15"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.7) brightness(0.85)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Get Directions button */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Avenue+Hassan+II+Berrechid+Maroc"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-brand-charcoal-light hover:bg-brand-red border border-white/8 hover:border-brand-red text-white/70 hover:text-white font-semibold text-sm py-3 px-4 rounded-xl transition-all duration-200 group mb-4"
            >
              <MapPin className="w-4 h-4 text-brand-gold group-hover:text-white transition-colors" />
              Obtenir l'itinéraire
              <svg className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>

            {/* Contact numbers */}
            <div className="space-y-2">
              <a
                href="tel:+212651668066"
                className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors group"
              >
                <Phone className="w-4 h-4 text-brand-gold/60 group-hover:text-brand-gold transition-colors" />
                0651 668 066
              </a>
              <a
                href="tel:+212687012067"
                className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors group"
              >
                <Phone className="w-4 h-4 text-brand-gold/60 group-hover:text-brand-gold transition-colors" />
                0687 012 067
              </a>
            </div>
          </div>
        </div>

        {/* Order Banner */}
        <div className="mt-14 rounded-2xl bg-gradient-to-r from-brand-red/20 via-brand-charcoal-mid to-brand-gold/10 border border-brand-gold/15 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-1">
              Prêt à commander? 🌯
            </h3>
            <p className="text-white/60 text-sm">
              Envoyez-nous votre commande sur WhatsApp — nous la préparerons avec soin!
            </p>
          </div>
          <a
            href={whatsappLink1}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#25D366]/30 text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Commander maintenant
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-xs text-center sm:text-left">
            © 2025 Snack Jour & Nuit — Tan Tan. Tous droits réservés.
          </p>
          <p className="text-white/25 text-xs">
            Tan Tan — 📞 0651 668 066
          </p>
        </div>
      </div>
    </footer>
  );
}
