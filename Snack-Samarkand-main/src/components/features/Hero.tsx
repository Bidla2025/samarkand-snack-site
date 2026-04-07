import heroBg from "@/assets/hero-bg.jpg";
import { WHATSAPP_PRIMARY } from "@/constants/menuData";

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    "السلام عليكم سناك Jour & Nuit، أريد تقديم طلب جديد:\nHello Snack Jour & Nuit, I would like to place an order:"
  );
  const whatsappLink = `https://wa.me/${WHATSAPP_PRIMARY}?text=${whatsappMessage}`;

  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Tacos et Pizza Samarkand"
          className="w-full h-full object-cover object-center"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
        {/* Red vignette accent */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-brand-red/20 to-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-8 md:right-24 w-64 h-64 rounded-full bg-brand-gold/5 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-16 w-48 h-48 rounded-full bg-brand-red/10 blur-2xl animate-pulse-slow" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-36">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-gold/15 border border-brand-gold/30 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
            <span className="text-brand-gold text-xs font-medium tracking-widest uppercase">
              Ouvert maintenant · Fast Food Premium
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-up">
            Snack{" "}
            <span className="text-gradient-gold">Jour & Nuit</span>
            <br />
            Le Vrai Goût
          </h1>

          {/* Subheading */}
          <p className="text-white/75 text-base md:text-lg lg:text-xl leading-relaxed mb-10 max-w-xl animate-fade-up">
            Tacos, Pizza, Pasticcio, Sandwiches, Poulet rôti — 
            chaque bouchée est une expérience. Commandez directement 
            via WhatsApp et régalez-vous!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-[#25D366]/30 text-base active:scale-95"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Order via WhatsApp
            </a>
            <button
              onClick={scrollToMenu}
              className="inline-flex items-center justify-center gap-2 border-2 border-brand-gold/60 text-brand-gold hover:border-brand-gold hover:bg-brand-gold/10 font-semibold px-8 py-4 rounded-full transition-all duration-300 text-base"
            >
              Voir le Menu
              <span className="text-lg">↓</span>
            </button>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-8 mt-14 pt-8 border-t border-white/10 animate-fade-up">
            <div>
              <div className="font-display text-2xl font-bold text-brand-gold">100%</div>
              <div className="text-white/60 text-xs uppercase tracking-wide mt-0.5">Frais & Naturel</div>
            </div>
            <div className="w-px h-10 bg-white/15" />
            <div>
              <div className="font-display text-2xl font-bold text-brand-gold">11</div>
              <div className="text-white/60 text-xs uppercase tracking-wide mt-0.5">Catégories</div>
            </div>
            <div className="w-px h-10 bg-white/15" />
            <div>
              <div className="font-display text-2xl font-bold text-brand-gold">⭐⭐⭐⭐⭐</div>
              <div className="text-white/60 text-xs uppercase tracking-wide mt-0.5">Qualité Premium</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/20" />
      </div>
    </section>
  );
}
