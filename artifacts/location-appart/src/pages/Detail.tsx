import { useParams, Link } from "wouter";
import { useState, useEffect, useCallback } from "react";
import { useSearch } from "wouter";
import {
  Star, MapPin, Share, Heart, Maximize, BedDouble, Bath, Users, Check,
  ChevronRight, ChevronDown, ChevronLeft, X, Grid3x3,
  Key, Home, Receipt, Clock, ShieldCheck, FileText, Moon, Building2
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { apartments } from "@/lib/mock-data";

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const mode = params.get("mode") === "long" ? "long" : "court";

  const apartment = apartments.find(a => a.id === id) || apartments[0];
  const [activeTab, setActiveTab] = useState("description");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [showDossier, setShowDossier] = useState(false);

  const openLightbox = (i: number) => { setLightboxIndex(i); setLightboxOpen(true); };
  const closeLightbox = () => setLightboxOpen(false);
  const prevPhoto = useCallback(() => setLightboxIndex(i => (i - 1 + apartment.images.length) % apartment.images.length), [apartment.images.length]);
  const nextPhoto = useCallback(() => setLightboxIndex(i => (i + 1) % apartment.images.length), [apartment.images.length]);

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

  const showLong = mode === "long" && apartment.monthlyPrice;
  const similar = apartments
    .filter(a => a.id !== apartment.id && (a.rentalMode === mode || a.rentalMode === "both"))
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col" onClick={closeLightbox}>
          <div className="flex items-center justify-between px-6 py-4 shrink-0" onClick={e => e.stopPropagation()}>
            <span className="text-white/70 text-sm font-medium">{lightboxIndex + 1} / {apartment.images.length}</span>
            <h2 className="text-white font-semibold text-sm hidden sm:block">{apartment.title}</h2>
            <button onClick={closeLightbox} className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center relative px-16 pb-4" onClick={e => e.stopPropagation()}>
            <button onClick={prevPhoto} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white p-3 rounded-full transition-colors z-10">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <img key={lightboxIndex} src={apartment.images[lightboxIndex]} alt="" className="max-h-full max-w-full object-contain rounded-xl select-none" style={{ maxHeight: "calc(100vh - 220px)" }} />
            <button onClick={nextPhoto} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white p-3 rounded-full transition-colors z-10">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <div className="shrink-0 px-6 pb-6 overflow-x-auto" onClick={e => e.stopPropagation()}>
            <div className="flex gap-2 justify-center">
              {apartment.images.map((img, i) => (
                <button key={i} onClick={() => setLightboxIndex(i)} className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${i === lightboxIndex ? "border-white scale-105 opacity-100" : "border-transparent opacity-50 hover:opacity-80"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Dossier modal */}
      {showDossier && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setShowDossier(false)}>
          <div className="bg-card rounded-2xl border border-border shadow-2xl p-8 max-w-md w-full" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Déposer un dossier</h2>
              <button onClick={() => setShowDossier(false)} className="p-2 rounded-full hover:bg-muted transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-muted-foreground text-sm mb-6">Renseignez vos informations pour soumettre votre candidature à l'hôte. Il reviendra vers vous sous 48h.</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Nom complet</label>
                <input type="text" placeholder="Jean Dupont" className="w-full border border-border rounded-xl p-3 bg-muted/30 outline-none focus:border-primary transition-colors text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Email</label>
                <input type="email" placeholder="jean@email.com" className="w-full border border-border rounded-xl p-3 bg-muted/30 outline-none focus:border-primary transition-colors text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Téléphone</label>
                <input type="tel" placeholder="+33 6 00 00 00 00" className="w-full border border-border rounded-xl p-3 bg-muted/30 outline-none focus:border-primary transition-colors text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Revenus mensuels nets</label>
                <input type="text" placeholder="Ex : 3 500 €" className="w-full border border-border rounded-xl p-3 bg-muted/30 outline-none focus:border-primary transition-colors text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Date d'entrée souhaitée</label>
                <input type="date" className="w-full border border-border rounded-xl p-3 bg-muted/30 outline-none focus:border-primary transition-colors text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Message à l'hôte</label>
                <textarea placeholder="Présentez-vous brièvement…" rows={3} className="w-full border border-border rounded-xl p-3 bg-muted/30 outline-none focus:border-primary transition-colors text-sm resize-none" />
              </div>
            </div>
            <button
              onClick={() => { alert("Votre dossier a bien été envoyé ! L'hôte vous contactera sous 48h."); setShowDossier(false); }}
              className="w-full mt-6 py-4 bg-primary text-white rounded-xl font-bold text-base hover:bg-primary/90 transition-all"
            >
              Envoyer mon dossier
            </button>
          </div>
        </div>
      )}

      <main className="flex-grow pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mode indicator */}
          <div className="flex items-center gap-2 mb-4">
            <Link href={`/appartements?mode=${mode}`} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
              {mode === "court" ? <Moon className="w-3.5 h-3.5" /> : <Building2 className="w-3.5 h-3.5" />}
              {mode === "court" ? "Courte durée" : "Longue durée"}
            </Link>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground line-clamp-1">{apartment.title}</span>
          </div>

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
                <button onClick={() => setIsSaved(s => !s)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors text-sm font-medium">
                  <Heart className={`w-4 h-4 transition-colors ${isSaved ? "fill-red-500 text-red-500" : ""}`} />
                  {isSaved ? "Sauvegardé" : "Sauvegarder"}
                </button>
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div className="relative mb-4">
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 h-[50vh] md:h-[65vh] rounded-2xl overflow-hidden">
              <div className="md:col-span-2 md:row-span-2 relative cursor-pointer group" onClick={() => openLightbox(0)}>
                <img src={apartment.images[0]} alt="Vue principale" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
              {apartment.images.slice(1, 5).map((img, i) => (
                <div key={i} className="hidden md:block relative overflow-hidden cursor-pointer group" onClick={() => openLightbox(i + 1)}>
                  <img src={img} alt={`Vue ${i + 2}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                </div>
              ))}
            </div>
            <button onClick={() => openLightbox(0)} className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-white transition-colors border border-border">
              <Grid3x3 className="w-4 h-4" /> Voir les {apartment.images.length} photos
            </button>
          </div>

          {/* Thumbnail strip */}
          <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
            {apartment.images.map((img, i) => (
              <button key={i} onClick={() => openLightbox(i)} className="shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 border-transparent hover:border-primary transition-all group">
                <img src={img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </button>
            ))}
          </div>

          {/* Main layout */}
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Left */}
            <div className="flex-1">

              {/* Specs */}
              <div className="flex flex-wrap items-center gap-6 py-6 border-y border-border mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary"><Users className="w-5 h-5" /></div>
                  <div><p className="text-sm text-muted-foreground">Capacité</p><p className="font-bold">{apartment.guests} pers.</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary"><BedDouble className="w-5 h-5" /></div>
                  <div><p className="text-sm text-muted-foreground">Chambres</p><p className="font-bold">{apartment.bedrooms > 0 ? `${apartment.bedrooms} ch.` : "Studio"}</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary"><Bath className="w-5 h-5" /></div>
                  <div><p className="text-sm text-muted-foreground">Salles de bain</p><p className="font-bold">{apartment.bathrooms} sdb</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary"><Maximize className="w-5 h-5" /></div>
                  <div><p className="text-sm text-muted-foreground">Surface</p><p className="font-bold">{apartment.surface} m²</p></div>
                </div>
                {showLong && apartment.furnished !== undefined && (
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary">{apartment.furnished ? <Key className="w-5 h-5" /> : <Home className="w-5 h-5" />}</div>
                    <div><p className="text-sm text-muted-foreground">Mobilier</p><p className="font-bold">{apartment.furnished ? "Meublé" : "Non meublé"}</p></div>
                  </div>
                )}
              </div>

              {/* Host */}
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
                {['description', 'equipements', 'reglement'].map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-6 py-4 text-sm font-bold whitespace-nowrap capitalize tracking-wide transition-colors relative ${activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {tab === 'equipements' ? 'Équipements' : tab === 'reglement' ? 'Règlement' : 'Description'}
                    {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></span>}
                  </button>
                ))}
              </div>

              <div className="min-h-[200px] mb-12">
                {activeTab === 'description' && (
                  <div className="text-muted-foreground leading-relaxed space-y-4">
                    <p>{apartment.description}</p>
                    <p>L'espace a été pensé dans les moindres détails pour assurer votre confort. {showLong ? "Idéal pour une installation durable, le logement est prêt à accueillir votre quotidien." : "Tout le linge de maison est fourni, ainsi qu'un kit de bienvenue."}</p>
                  </div>
                )}
                {activeTab === 'equipements' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {apartment.amenities.map((a, i) => (
                      <div key={i} className="flex items-center gap-3"><Check className="w-5 h-5 text-primary shrink-0" /><span>{a}</span></div>
                    ))}
                  </div>
                )}
                {activeTab === 'reglement' && (
                  <ul className="space-y-4 text-muted-foreground">
                    {showLong ? (
                      <>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Durée minimale : {apartment.minDuration}</li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Caution : {apartment.caution} de loyer</li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>État des lieux à l'entrée et à la sortie</li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Assurance habitation obligatoire</li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Animaux de compagnie : à discuter</li>
                      </>
                    ) : (
                      <>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Arrivée entre 15:00 et 20:00</li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Départ avant 11:00</li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Non fumeur</li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Pas de fêtes ni de soirées</li>
                        <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>Animaux non admis</li>
                      </>
                    )}
                  </ul>
                )}
              </div>

              {/* Similar */}
              {similar.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Logements similaires</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {similar.map(apt => (
                      <Link key={apt.id} href={`/appartements/${apt.id}?mode=${mode}`}>
                        <div className="group bg-card rounded-xl overflow-hidden border border-border/50 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
                          <div className="aspect-[4/3] overflow-hidden">
                            <img src={apt.images[0]} alt={apt.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="p-3">
                            <p className="font-semibold text-sm line-clamp-1">{apt.title}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-muted-foreground text-xs">{apt.location.city}</span>
                              <div className="flex items-center gap-1 text-xs font-medium">
                                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />{apt.rating}
                              </div>
                            </div>
                            <p className="text-sm font-bold mt-1">
                              {mode === "long" && apt.monthlyPrice ? `${apt.monthlyPrice.toLocaleString("fr-FR")}€ / mois` : `${apt.price}€ / nuit`}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right — Booking / Application card */}
            <div className="lg:w-96 shrink-0">
              <div className="sticky top-28">
                {showLong ? (
                  /* LONG-TERM card */
                  <div className="bg-card rounded-2xl border border-border shadow-xl p-6">
                    <div className="flex items-end justify-between mb-6">
                      <div>
                        <span className="text-3xl font-bold">{apartment.monthlyPrice?.toLocaleString("fr-FR")}€</span>
                        <span className="text-muted-foreground"> / mois</span>
                      </div>
                      <div className="flex flex-col items-end text-sm">
                        <div className="flex items-center gap-1 font-medium">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" /><span>{apartment.rating}</span>
                        </div>
                        <span className="text-muted-foreground underline">{apartment.reviewCount} avis</span>
                      </div>
                    </div>

                    {/* Info tiles */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <div className="bg-muted/40 rounded-xl p-3 flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-semibold uppercase"><Receipt className="w-3.5 h-3.5" /> Charges</div>
                        <p className="font-bold text-sm">{apartment.chargesIncluses ? "Incluses" : "Non incluses"}</p>
                      </div>
                      <div className="bg-muted/40 rounded-xl p-3 flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-semibold uppercase">{apartment.furnished ? <Key className="w-3.5 h-3.5" /> : <Home className="w-3.5 h-3.5" />} Mobilier</div>
                        <p className="font-bold text-sm">{apartment.furnished ? "Meublé" : "Non meublé"}</p>
                      </div>
                      <div className="bg-muted/40 rounded-xl p-3 flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-semibold uppercase"><Clock className="w-3.5 h-3.5" /> Durée min.</div>
                        <p className="font-bold text-sm">{apartment.minDuration}</p>
                      </div>
                      <div className="bg-muted/40 rounded-xl p-3 flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-semibold uppercase"><ShieldCheck className="w-3.5 h-3.5" /> Caution</div>
                        <p className="font-bold text-sm">{apartment.caution} de loyer</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowDossier(true)}
                      className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                      <FileText className="w-5 h-5" /> Déposer un dossier
                    </button>
                    <p className="text-center text-sm text-muted-foreground mt-4">L'hôte vous répondra sous 48h</p>

                    <div className="mt-5 pt-5 border-t border-border">
                      <p className="text-xs text-muted-foreground text-center">
                        Dossier à préparer : pièce d'identité, 3 derniers bulletins de salaire, avis d'imposition
                      </p>
                    </div>
                  </div>
                ) : (
                  /* SHORT-TERM card */
                  <div className="bg-card rounded-2xl border border-border shadow-xl p-6">
                    <div className="flex items-end justify-between mb-6">
                      <div>
                        <span className="text-2xl font-bold">{apartment.price}€</span>
                        <span className="text-muted-foreground"> / nuit</span>
                      </div>
                      <div className="flex flex-col items-end text-sm">
                        <div className="flex items-center gap-1 font-medium">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" /><span>{apartment.rating}</span>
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
                    <button onClick={() => alert("Redirection vers la passerelle de paiement…")} className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 active:scale-[0.98]">
                      Réserver
                    </button>
                    <p className="text-center text-sm text-muted-foreground mt-4">Aucun montant ne sera débité pour le moment</p>
                  </div>
                )}

                {/* Switch mode hint */}
                {apartment.rentalMode === "both" && (
                  <div className="mt-4 p-4 bg-muted/50 rounded-xl border border-border text-sm text-center">
                    {showLong ? (
                      <p>Ce logement est aussi disponible en <Link href={`/appartements/${apartment.id}?mode=court`} className="text-primary font-semibold hover:underline">courte durée</Link></p>
                    ) : (
                      <p>Ce logement est aussi disponible à la <Link href={`/appartements/${apartment.id}?mode=long`} className="text-primary font-semibold hover:underline">longue durée</Link></p>
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
