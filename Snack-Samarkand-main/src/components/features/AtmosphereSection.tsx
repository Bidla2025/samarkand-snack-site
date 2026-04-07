import atmosphereImg from "@/assets/atmosphere.jpg";
import { WHATSAPP_PRIMARY } from "@/constants/menuData";

const features = [
  {
    icon: "🌟",
    title: "Héritage Culturel",
    desc: "Nommé en hommage à Samarkand, cité légendaire sur la Route de la Soie — symbole de rencontres et de saveurs du monde.",
  },
  {
    icon: "🧼",
    title: "Hygiène Irréprochable",
    desc: "Préparations quotidiennes avec des ingrédients frais. Un espace de cuisine propre et certifié pour votre sécurité.",
  },
  {
    icon: "⚡",
    title: "Service Rapide",
    desc: "Fast food sans compromettre la qualité. Votre commande prête en quelques minutes, sur place ou à emporter.",
  },
  {
    icon: "💎",
    title: "Qualité Premium",
    desc: "Ingrédients sélectionnés, recettes maison, saveurs authentiques. Le fast food réinventé avec exigence.",
  },
];

export default function AtmosphereSection() {
  const visitLink = `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(
    "Bonjour Samarkand! Je voudrais réserver une table ou en savoir plus sur votre restaurant. Merci!"
  )}`;

  return (
    <section id="atmosphere" className="py-20 md:py-28 bg-brand-charcoal relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(245,166,35,0.8) 1px, transparent 0)`,
        backgroundSize: "48px 48px"
      }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="section-subtitle">Qui Sommes-Nous</div>
          <h2 className="section-title text-3xl md:text-5xl">
            Notre <span className="text-gradient-gold">Ambiance</span>
          </h2>
          <div className="divider-gold mx-auto mt-4 mb-6" />
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto">
            Un espace pensé pour allier convivialité, rapidité et plaisir culinaire — 
            où chaque repas devient un moment mémorable.
          </p>
        </div>

        {/* Main content: image + features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image side */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-red via-brand-gold to-brand-red rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
            <div className="relative rounded-2xl overflow-hidden border border-brand-gold/20">
              <img
                src={atmosphereImg}
                alt="Samarkand Snack & Fast Food — Avenue Hassan II"
                className="w-full h-[400px] md:h-[500px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-brand-black/80 backdrop-blur-md rounded-xl px-5 py-4 border border-brand-gold/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center text-xl flex-shrink-0">
                      🏆
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">Samarkand Snack & Fast Food</div>
                      <div className="text-brand-gold/80 text-xs">Avenue Hassan II — Votre adresse fast food de référence</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="bg-brand-charcoal-light border border-white/5 hover:border-brand-gold/20 rounded-2xl p-6 transition-all duration-300 hover:bg-brand-charcoal-mid hover:shadow-lg hover:shadow-brand-gold/5 group"
              >
                <div className="text-3xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feat.icon}
                </div>
                <h3 className="font-display text-base font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Story section */}
        <div className="bg-gradient-to-r from-brand-red/10 via-brand-charcoal-light to-brand-gold/10 rounded-3xl border border-white/5 p-8 md:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-4xl mb-6">🌍</div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
              L'Esprit de{" "}
              <span className="text-gradient-gold">Samarkand</span>
            </h3>
            <p className="text-white/65 text-base md:text-lg leading-relaxed mb-4">
              Comme l'ancienne ville carrefour des routes commerciales, Samarkand Snack est 
              un lieu de rencontre des saveurs : de la tradition orientale au fast food moderne, 
              nous fusionnons les meilleures techniques culinaires pour vous offrir une expérience 
              gustative unique.
            </p>
            <p className="text-white/65 text-base leading-relaxed mb-8">
              Chaque jour, notre équipe passionnée prépare vos plats avec soin, 
              en sélectionnant les meilleurs ingrédients pour garantir fraîcheur et qualité. 
              C'est notre engagement envers vous depuis le premier jour.
            </p>
            <a
              href={visitLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-brand-gold/30 text-sm"
            >
              Nous contacter sur WhatsApp
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
