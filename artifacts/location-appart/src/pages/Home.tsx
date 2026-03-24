import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, MapPin, Calendar, Users, Banknote, Maximize2, ShieldCheck, Gem, HeadphonesIcon, Star, Moon, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ApartmentCard } from "@/components/ui/ApartmentCard";
import { apartments } from "@/lib/mock-data";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchCity, setSearchCity] = useState("");
  const [rentalMode, setRentalMode] = useState<"court" | "long">("court");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation(`/appartements?mode=${rentalMode}&city=${encodeURIComponent(searchCity)}`);
  };

  const featured = apartments
    .filter(a => a.rentalMode === rentalMode || a.rentalMode === "both")
    .slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">

        {/* HERO */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1920"
              alt="Luxury interior background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl text-white"
            >
              <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
                {rentalMode === "court"
                  ? "Trouvez votre appartement idéal pour des séjours inoubliables"
                  : "Trouvez votre prochain chez-vous, pour y vivre vraiment"}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-10 font-light">
                {rentalMode === "court"
                  ? "Une sélection rigoureuse d'appartements de prestige pour vos voyages d'affaires ou escapades en famille."
                  : "Appartements meublés et non meublés disponibles à la location longue durée — bail, vie quotidienne, chez soi."}
              </p>
            </motion.div>

            {/* Mode toggle + search box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl"
            >
              {/* Toggle tabs */}
              <div className="flex mb-0 w-fit">
                <button
                  onClick={() => setRentalMode("court")}
                  className={`flex items-center gap-2 px-5 py-3 text-sm font-bold rounded-t-xl transition-all ${
                    rentalMode === "court"
                      ? "bg-white text-foreground shadow-sm"
                      : "bg-white/20 text-white hover:bg-white/30 backdrop-blur"
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  Courte durée
                </button>
                <button
                  onClick={() => setRentalMode("long")}
                  className={`flex items-center gap-2 px-5 py-3 text-sm font-bold rounded-t-xl transition-all ml-1 ${
                    rentalMode === "long"
                      ? "bg-white text-foreground shadow-sm"
                      : "bg-white/20 text-white hover:bg-white/30 backdrop-blur"
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  Longue durée
                </button>
              </div>

              {/* Search box */}
              <div className="bg-white rounded-b-2xl rounded-tr-2xl p-4 md:p-6 shadow-2xl">
                <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">

                  <div className="flex-1 flex items-center gap-3 bg-muted/50 p-3 md:p-4 rounded-xl border border-transparent focus-within:border-primary transition-colors">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Ville</label>
                      <input
                        type="text"
                        placeholder="Paris, Lyon, Nice…"
                        className="w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70"
                        value={searchCity}
                        onChange={(e) => setSearchCity(e.target.value)}
                      />
                    </div>
                  </div>

                  {rentalMode === "court" ? (
                    <>
                      <div className="flex-1 flex items-center gap-3 bg-muted/50 p-3 md:p-4 rounded-xl">
                        <Calendar className="w-5 h-5 text-primary shrink-0" />
                        <div className="flex-1">
                          <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Dates</label>
                          <input type="text" placeholder="Arrivée — Départ" className="w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70" />
                        </div>
                      </div>
                      <div className="flex-1 flex items-center gap-3 bg-muted/50 p-3 md:p-4 rounded-xl">
                        <Users className="w-5 h-5 text-primary shrink-0" />
                        <div className="flex-1">
                          <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Voyageurs</label>
                          <input type="text" placeholder="Combien ?" className="w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex-1 flex items-center gap-3 bg-muted/50 p-3 md:p-4 rounded-xl">
                        <Banknote className="w-5 h-5 text-primary shrink-0" />
                        <div className="flex-1">
                          <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Budget mensuel</label>
                          <input type="text" placeholder="Max. loyer (€/mois)" className="w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70" />
                        </div>
                      </div>
                      <div className="flex-1 flex items-center gap-3 bg-muted/50 p-3 md:p-4 rounded-xl">
                        <Maximize2 className="w-5 h-5 text-primary shrink-0" />
                        <div className="flex-1">
                          <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Surface min.</label>
                          <input type="text" placeholder="Ex : 40 m²" className="w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70" />
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    className="bg-primary hover:bg-primary/90 text-white p-4 md:px-8 rounded-xl flex items-center justify-center gap-2 font-bold transition-all hover:shadow-lg shadow-primary/25 md:w-auto w-full"
                  >
                    <Search className="w-5 h-5" />
                    <span className="md:hidden">Rechercher</span>
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURED */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground mb-3">
                  {rentalMode === "court" ? "Nos coups de cœur" : "Logements disponibles"}
                </h2>
                <p className="text-muted-foreground">
                  {rentalMode === "court"
                    ? "Les logements les plus appréciés pour vos séjours."
                    : "Des biens de qualité pour s'installer durablement."}
                </p>
              </div>
              <Link href={`/appartements?mode=${rentalMode}`} className="hidden sm:flex items-center gap-2 font-medium text-primary hover:text-primary/80 transition-colors">
                Voir tout <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Mode pills */}
            <div className="flex gap-3 mb-8">
              {(["court", "long"] as const).map(m => (
                <button
                  key={m}
                  onClick={() => setRentalMode(m)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                    rentalMode === m
                      ? "bg-primary text-white border-primary shadow"
                      : "bg-card border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {m === "court" ? "🌙 Courte durée" : "🏠 Longue durée"}
                </button>
              ))}
            </div>

            {featured.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {featured.map(apt => (
                  <ApartmentCard key={apt.id} apartment={apt} mode={rentalMode} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-muted-foreground">Aucun logement disponible pour ce mode pour le moment.</div>
            )}

            <div className="mt-10 text-center sm:hidden">
              <Link href={`/appartements?mode=${rentalMode}`} className="inline-block py-3 px-6 rounded-xl border-2 border-primary text-primary font-medium w-full">
                Voir tous les logements
              </Link>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">Pourquoi choisir LocAppart ?</h2>
              <p className="text-muted-foreground">Courte ou longue durée — nous redéfinissons les standards de la location pour vous offrir une expérience sans compromis.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: <Gem className="w-8 h-8" />, title: "Qualité Premium", desc: "Chaque appartement est visité et vérifié par nos experts selon 50 critères de qualité stricts." },
                { icon: <ShieldCheck className="w-8 h-8" />, title: "Paiement Sécurisé", desc: "Vos transactions sont cryptées et vos fonds conservés en toute sécurité jusqu'à votre entrée dans les lieux." },
                { icon: <HeadphonesIcon className="w-8 h-8" />, title: "Support 24/7", desc: "Notre équipe est disponible à tout moment pour répondre à vos questions, que vous louiez une nuit ou un an." },
              ].map((b, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">{b.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{b.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-background overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-display font-bold text-foreground mb-16 text-center">Ce qu'ils disent de nous</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Julien M.", role: "Voyageur d'affaires", text: "Le loft à Paris était exactement comme sur les photos. Propre, idéalement situé et le service client a été irréprochable." },
                { name: "Claire & Thomas", role: "En vacances", text: "Nous avons passé une semaine de rêve dans la villa à Cannes. La plateforme est très facile à utiliser et rassurante." },
                { name: "Sarah L.", role: "Expatriée — 6 mois", text: "J'ai trouvé mon appartement longue durée à Lyon en moins de 48h. Dossier simple, bail clair, et l'appart était exactement comme décrit." }
              ].map((t, i) => (
                <div key={i} className="bg-card p-8 rounded-2xl border border-border/50 shadow-sm">
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-foreground text-lg mb-8 font-serif italic">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-lg font-bold text-primary">{t.name.charAt(0)}</div>
                    <div>
                      <h4 className="font-bold text-foreground">{t.name}</h4>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
