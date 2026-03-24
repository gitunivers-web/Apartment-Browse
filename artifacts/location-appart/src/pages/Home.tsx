import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, MapPin, Calendar, Users, ShieldCheck, Gem, HeadphonesIcon, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ApartmentCard } from "@/components/ui/ApartmentCard";
import { apartments } from "@/lib/mock-data";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchCity, setSearchCity] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation(`/appartements?city=${encodeURIComponent(searchCity)}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            {/* landing page hero luxury modern living room interior design */}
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
                Trouvez votre appartement idéal pour des séjours inoubliables
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-10 font-light">
                Une sélection rigoureuse d'appartements de prestige pour vos voyages d'affaires ou vos escapades en famille.
              </p>
            </motion.div>

            {/* Search Box */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-2xl p-4 md:p-6 shadow-2xl max-w-4xl"
            >
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center gap-3 bg-muted/50 p-3 md:p-4 rounded-xl border border-transparent focus-within:border-primary transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Destination</label>
                    <input 
                      type="text" 
                      placeholder="Où allez-vous ?" 
                      className="w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70"
                      value={searchCity}
                      onChange={(e) => setSearchCity(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex-1 flex items-center gap-3 bg-muted/50 p-3 md:p-4 rounded-xl">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Dates</label>
                    <input 
                      type="text" 
                      placeholder="Ajouter des dates" 
                      className="w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70"
                    />
                  </div>
                </div>

                <div className="flex-1 flex items-center gap-3 bg-muted/50 p-3 md:p-4 rounded-xl">
                  <Users className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Voyageurs</label>
                    <input 
                      type="text" 
                      placeholder="Qui ?" 
                      className="w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-white p-4 md:px-8 rounded-xl flex items-center justify-center gap-2 font-bold transition-all hover:shadow-lg shadow-primary/25 md:w-auto w-full"
                >
                  <Search className="w-5 h-5" />
                  <span className="md:hidden">Rechercher</span>
                </button>
              </form>
            </motion.div>
          </div>
        </section>

        {/* FEATURED APARTMENTS */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground mb-4">Nos coups de cœur</h2>
                <p className="text-muted-foreground">Découvrez les logements les plus appréciés par notre communauté.</p>
              </div>
              <Link href="/appartements" className="hidden sm:flex items-center gap-2 font-medium text-primary hover:text-primary/80 transition-colors">
                Voir tout <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {apartments.slice(0, 6).map((apt) => (
                <ApartmentCard key={apt.id} apartment={apt} />
              ))}
            </div>
            
            <div className="mt-10 text-center sm:hidden">
              <Link href="/appartements" className="inline-block py-3 px-6 rounded-xl border-2 border-primary text-primary font-medium w-full">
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
              <p className="text-muted-foreground">Nous redéfinissons les standards de la location de courte durée pour vous offrir une expérience sans compromis.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Gem className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Qualité Premium</h3>
                <p className="text-muted-foreground leading-relaxed">Chaque appartement est visité et vérifié par nos experts selon 50 critères de qualité stricts.</p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Paiement Sécurisé</h3>
                <p className="text-muted-foreground leading-relaxed">Vos transactions sont cryptées et nous conservons votre paiement jusqu'à votre arrivée sur les lieux.</p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <HeadphonesIcon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Support 24/7</h3>
                <p className="text-muted-foreground leading-relaxed">Notre équipe de conciergerie est disponible à tout moment pour répondre à vos moindres désirs.</p>
              </div>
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
                { name: "Sarah L.", role: "Expatriée", text: "Un mois dans le studio à Lyon pendant ma transition. Parfaitement équipé, je m'y suis sentie comme à la maison dès le premier jour." }
              ].map((testimonial, i) => (
                <div key={i} className="bg-card p-8 rounded-2xl border border-border/50 shadow-sm relative">
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-foreground text-lg mb-8 font-serif italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-lg font-bold text-primary">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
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
