import { useParams, Link } from "wouter";
import { useState } from "react";
import { Star, MapPin, Share, Heart, Maximize, BedDouble, Bath, Users, Check, ChevronRight, ChevronDown } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { apartments } from "@/lib/mock-data";

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  // For demo, just find by ID or fallback to first
  const apartment = apartments.find(a => a.id === id) || apartments[0];
  const [activeTab, setActiveTab] = useState("description");

  const handleBooking = () => {
    alert("Redirection vers la passerelle de paiement...");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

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
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors text-sm font-medium">
                  <Heart className="w-4 h-4" /> Sauvegarder
                </button>
              </div>
            </div>
          </div>

          {/* Image Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[40vh] md:h-[60vh] mb-12 rounded-2xl overflow-hidden">
            <div className="md:col-span-2 md:row-span-2 relative">
              <img src={apartment.images[0]} alt="Vue principale" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
            </div>
            {apartment.images.slice(1, 5).map((img, i) => (
              <div key={i} className="hidden md:block relative overflow-hidden">
                <img src={img} alt={`Vue ${i+2}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
              </div>
            ))}
            <button className="absolute bottom-6 right-6 bg-white/90 backdrop-blur px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-white transition-colors border border-border">
              Afficher toutes les photos
            </button>
          </div>

          {/* Main Layout */}
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left Column - Content */}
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
                    <p className="font-bold">{apartment.bedrooms} chambres</p>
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
                    {tab === 'equipements' ? 'Équipements' : tab === 'reglement' ? 'Règlement' : tab}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></span>
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="min-h-[200px] mb-12">
                {activeTab === 'description' && (
                  <div className="prose max-w-none text-muted-foreground leading-relaxed">
                    <p>{apartment.description}</p>
                    <p className="mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                  </div>
                )}
                {activeTab === 'equipements' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {apartment.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-3 text-foreground">
                        <Check className="w-5 h-5 text-primary" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'reglement' && (
                  <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary"></span> Arrivée entre 15:00 et 20:00</li>
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary"></span> Départ avant 11:00</li>
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary"></span> Non fumeur</li>
                    <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary"></span> Pas de fêtes ni de soirées</li>
                  </ul>
                )}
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
