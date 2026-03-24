import { useParams, Link } from "wouter";
import { useState, useEffect, useCallback } from "react";
import { Star, MapPin, Share, Heart, Maximize, BedDouble, Bath, Users, Check, ChevronRight, ChevronDown, ChevronLeft, X, Grid3x3 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { apartments } from "@/lib/mock-data";

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  const apartment = apartments.find(a => a.id === id) || apartments[0];
  const [activeTab, setActiveTab] = useState("description");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const prevPhoto = useCallback(() => {
    setLightboxIndex(i => (i - 1 + apartment.images.length) % apartment.images.length);
  }, [apartment.images.length]);

  const nextPhoto = useCallback(() => {
    setLightboxIndex(i => (i + 1) % apartment.images.length);
  }, [apartment.images.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, prevPhoto, nextPhoto]);

  const handleBooking = () => {
    alert("Redirection vers la passerelle de paiement...");
  };

  const similar = apartments.filter(a => a.id !== apartment.id).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col" onClick={closeLightbox}>
          {/* Top bar */}
          <div className="flex items-center justify-between px-6 py-4 shrink-0" onClick={e => e.stopPropagation()}>
            <span className="text-white/70 text-sm font-medium">{lightboxIndex + 1} / {apartment.images.length}</span>
            <h2 className="text-white font-semibold text-sm hidden sm:block">{apartment.title}</h2>
            <button onClick={closeLightbox} className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main photo */}
          <div className="flex-1 flex items-center justify-center relative px-16 pb-4" onClick={e => e.stopPropagation()}>
            <button
              onClick={prevPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white p-3 rounded-full backdrop-blur transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              key={lightboxIndex}
              src={apartment.images[lightboxIndex]}
              alt={`Photo ${lightboxIndex + 1}`}
              className="max-h-full max-w-full object-contain rounded-xl select-none"
              style={{ maxHeight: "calc(100vh - 220px)" }}
            />

            <button
              onClick={nextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white p-3 rounded-full backdrop-blur transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Thumbnail strip */}
          <div className="shrink-0 px-6 pb-6 overflow-x-auto" onClick={e => e.stopPropagation()}>
            <div className="flex gap-2 justify-center">
              {apartment.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                    i === lightboxIndex ? "border-white opacity-100 scale-105" : "border-transparent opacity-50 hover:opacity-80"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">{apartment.title}</h1>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{apartment.rating}</span>
                  <span className="text-muted-foreground underline">({apartment.reviewCount} avis)</span>
                </div>
                <span className="text-muted-foreground">•</span>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="underline">{apartment.location.neighborhood}, {apartment.location.city}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors text-sm font-medium">
                  <Share className="w-4 h-4" /> Partager
                </button>
                <button
                  onClick={() => setIsSaved(s => !s)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors text-sm font-medium"
                >
                  <Heart className={`w-4 h-4 transition-colors ${isSaved ? "fill-red-500 text-red-500" : ""}`} />
                  {isSaved ? "Sauvegardé" : "Sauvegarder"}
                </button>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="relative mb-12">
            {/* Main grid: 1 large + 4 thumbnail */}
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 h-[50vh] md:h-[65vh] rounded-2xl overflow-hidden">
              <div className="md:col-span-2 md:row-span-2 relative cursor-pointer group" onClick={() => openLightbox(0)}>
                <img
                  src={apartment.images[0]}
                  alt="Vue principale"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
              {apartment.images.slice(1, 5).map((img, i) => (
                <div key={i} className="hidden md:block relative overflow-hidden cursor-pointer group" onClick={() => openLightbox(i + 1)}>
                  <img
                    src={img}
                    alt={`Vue ${i + 2}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                </div>
              ))}
            </div>

            {/* "Voir toutes" button */}
            <button
              onClick={() => openLightbox(0)}
              className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-white transition-colors border border-border"
            >
              <Grid3x3 className="w-4 h-4" />
              Voir les {apartment.images.length} photos
            </button>
          </div>

          {/* Horizontal thumbnail strip (below gallery) */}
          <div className="flex gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide">
            {apartment.images.map((img, i) => (
              <button
                key={i}
                onClick={() => openLightbox(i)}
                className="shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 border-transparent hover:border-primary transition-all group"
              >
                <img src={img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </button>
            ))}
          </div>

          {/* Main Layout */}
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Left Column */}
            <div className="flex-1">

              {/* Specs Bar */}
              <div className="flex flex-wrap items-center gap-6 py-6 border-y border-border mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary"><Users className="w-5 h-5" /></div>
                  <div>
                    <p className="text-sm text-muted-foreground">Capacité</p>
                    <p className="font-bold">{apartment.guests} voyageurs</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary"><BedDouble className="w-5 h-5" /></div>
                  <div>
                    <p className="text-sm text-muted-foreground">Chambres</p>
                    <p className="font-bold">{apartment.bedrooms} ch.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary"><Bath className="w-5 h-5" /></div>
                  <div>
                    <p className="text-sm text-muted-foreground">Salles de bain</p>
                    <p className="font-bold">{apartment.bathrooms} sdb</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary"><Maximize className="w-5 h-5" /></div>
                  <div>
                    <p className="text-sm text-muted-foreground">Surface</p>
                    <p className="font-bold">{apartment.surface} m²</p>
                  </div>
                </div>
              </div>

              {/* Host Profile Bar */}
              <div className="flex justify-between items-center bg-muted/30 p-6 rounded-2xl mb-8">
                <div className="flex items-center gap-4">
                  <img src={apartment.host.avatar} alt={apartment.host.name} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" />
                  <div>
                    <h3 className="font-bold text-lg">Hôte : {apartment.host.name}</h3>
                    <p className="text-sm text-muted-foreground">{apartment.host.joined}</p>
                  </div>
                </div>
                {apartment.host.superhost && (
                  <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold flex items-center gap-1">
                    <Star className="w-4 h-4" /> Superhost
                  </div>
                )}
              </div>

              {/* Tabs */}
              <div className="flex border-b border-border mb-8 overflow-x-auto">
                {['description', 'equipements', 'reglement'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-4 text-sm font-bold whitespace-nowrap capitalize tracking-wide transition-colors relative ${
                      activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab === 'equipements' ? 'Équipements' : tab === 'reglement' ? 'Règlement' : 'Description'}
                    {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></span>}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="min-h-[200px] mb-12">
                {activeTab === 'description' && (
                  <div className="text-muted-foreground leading-relaxed space-y-4">
                    <p>{apartment.description}</p>
                    <p>L'espace a été pensé dans les moindres détails pour assurer votre confort. Tout le linge de maison est fourni, ainsi qu'un kit de bienvenue. Le quartier est calme et bien desservi en transports en commun, à quelques minutes des principales attractions.</p>
                  </div>
                )}
                {activeTab === 'equipements' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {apartment.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-3 text-foreground">
                        <Check className="w-5 h-5 text-primary shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'reglement' && (
                  <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span> Arrivée entre 15:00 et 20:00</li>
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span> Départ avant 11:00</li>
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span> Non fumeur</li>
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span> Pas de fêtes ni de soirées</li>
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span> Animaux non admis</li>
                  </ul>
                )}
              </div>

              {/* Similar apartments */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Appartements similaires</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {similar.map(apt => (
                    <Link key={apt.id} href={`/appartements/${apt.id}`}>
                      <div className="group bg-card rounded-xl overflow-hidden border border-border/50 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img src={apt.images[0]} alt={apt.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-3">
                          <p className="font-semibold text-sm line-clamp-1">{apt.title}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-muted-foreground text-xs">{apt.location.city}</span>
                            <div className="flex items-center gap-1 text-xs font-medium">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              {apt.rating}
                            </div>
                          </div>
                          <p className="text-sm font-bold mt-1">{apt.price}€ <span className="font-normal text-muted-foreground">/ nuit</span></p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column - Sticky Booking Card */}
            <div className="lg:w-96 shrink-0 relative">
              <div className="sticky top-28 bg-card rounded-2xl border border-border shadow-xl p-6">
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <span className="text-2xl font-bold">{apartment.price}€</span>
                    <span className="text-muted-foreground"> / nuit</span>
                  </div>
                  <div className="flex flex-col items-end text-sm">
                    <div className="flex items-center gap-1 font-medium">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>{apartment.rating}</span>
                    </div>
                    <span className="text-muted-foreground underline">{apartment.reviewCount} avis</span>
                  </div>
                </div>

                <div className="border border-border rounded-xl mb-6 overflow-hidden">
                  <div className="flex border-b border-border">
                    <div className="flex-1 p-3 border-r border-border hover:bg-muted transition-colors cursor-pointer">
                      <p className="text-[10px] font-bold uppercase text-muted-foreground">Arrivée</p>
                      <p className="font-medium">Ajouter une date</p>
                    </div>
                    <div className="flex-1 p-3 hover:bg-muted transition-colors cursor-pointer">
                      <p className="text-[10px] font-bold uppercase text-muted-foreground">Départ</p>
                      <p className="font-medium">Ajouter une date</p>
                    </div>
                  </div>
                  <div className="p-3 hover:bg-muted transition-colors cursor-pointer flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-muted-foreground">Voyageurs</p>
                      <p className="font-medium">1 voyageur</p>
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                <button
                  onClick={handleBooking}
                  className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 active:scale-[0.98]"
                >
                  Réserver
                </button>
                <p className="text-center text-sm text-muted-foreground mt-4">
                  Aucun montant ne sera débité pour le moment
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
