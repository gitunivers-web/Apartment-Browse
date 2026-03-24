import { useState } from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ApartmentCard } from "@/components/ui/ApartmentCard";
import { allApartments, AMENITIES_LIST, APARTMENT_TYPES } from "@/lib/mock-data";

export default function Listing() {
  const [priceRange, setPriceRange] = useState(500);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const toggleType = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  // Simple client side filtering mock
  const filteredApartments = allApartments.filter(apt => {
    if (apt.price > priceRange) return false;
    if (selectedTypes.length > 0 && !selectedTypes.includes(apt.type)) return false;
    if (selectedAmenities.length > 0 && !selectedAmenities.every(a => apt.amenities.includes(a))) return false;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header & Mobile Filter Toggle */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 border-b border-border mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Appartements à louer</h1>
              <p className="text-muted-foreground mt-2">{filteredApartments.length} logements correspondent à vos critères</p>
            </div>
            
            <div className="flex items-center gap-4 w-full md:w-auto">
              <button className="md:hidden flex-1 flex items-center justify-center gap-2 py-3 px-4 border border-border rounded-xl bg-card font-medium">
                <SlidersHorizontal className="w-4 h-4" /> Filtres
              </button>
              <button className="flex-1 md:w-auto flex items-center justify-between gap-2 py-3 px-4 border border-border rounded-xl bg-card font-medium min-w-[200px]">
                Trier par : Recommandé <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* SIDEBAR FILTERS */}
            <aside className="hidden lg:block w-72 shrink-0">
              <div className="sticky top-28 space-y-8 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                
                {/* Price Filter */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Prix par nuit</h3>
                  <p className="text-sm text-muted-foreground mb-4">Maximum: {priceRange}€</p>
                  <input 
                    type="range" 
                    min="50" max="1000" step="10"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>50€</span>
                    <span>1000€+</span>
                  </div>
                </div>

                <hr className="border-border" />

                {/* Type Filter */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Type de logement</h3>
                  <div className="space-y-3">
                    {APARTMENT_TYPES.map(type => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-5 h-5 rounded border border-border group-hover:border-primary transition-colors">
                          <input 
                            type="checkbox" 
                            className="peer appearance-none w-full h-full cursor-pointer"
                            checked={selectedTypes.includes(type)}
                            onChange={() => toggleType(type)}
                          />
                          <div className="absolute inset-0 bg-primary scale-0 peer-checked:scale-100 rounded-[2px] transition-transform duration-200"></div>
                        </div>
                        <span className="text-foreground">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <hr className="border-border" />

                {/* Amenities Filter */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Équipements</h3>
                  <div className="space-y-3">
                    {AMENITIES_LIST.slice(0, 6).map(amenity => (
                      <label key={amenity} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-5 h-5 rounded border border-border group-hover:border-primary transition-colors">
                          <input 
                            type="checkbox" 
                            className="peer appearance-none w-full h-full cursor-pointer"
                            checked={selectedAmenities.includes(amenity)}
                            onChange={() => toggleAmenity(amenity)}
                          />
                          <div className="absolute inset-0 bg-primary scale-0 peer-checked:scale-100 rounded-[2px] transition-transform duration-200"></div>
                        </div>
                        <span className="text-foreground">{amenity}</span>
                      </label>
                    ))}
                  </div>
                  <button className="text-primary font-medium text-sm mt-4 hover:underline">
                    Afficher plus d'équipements
                  </button>
                </div>

              </div>
            </aside>

            {/* MAIN GRID */}
            <div className="flex-1">
              {filteredApartments.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredApartments.map((apt) => (
                      <ApartmentCard key={apt.id} apartment={apt} />
                    ))}
                  </div>
                  
                  {/* Pagination */}
                  <div className="flex justify-center mt-12 gap-2">
                    <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50">
                      &lt;
                    </button>
                    <button className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold shadow-md">
                      1
                    </button>
                    <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                      2
                    </button>
                    <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                      3
                    </button>
                    <span className="w-10 h-10 flex items-center justify-center text-muted-foreground">...</span>
                    <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                      &gt;
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-20 bg-card rounded-2xl border border-border border-dashed">
                  <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Aucun résultat</h3>
                  <p className="text-muted-foreground">Modifiez vos filtres pour voir plus de logements.</p>
                  <button 
                    onClick={() => { setPriceRange(1000); setSelectedTypes([]); setSelectedAmenities([]); }}
                    className="mt-6 px-6 py-3 bg-primary/10 text-primary font-bold rounded-xl hover:bg-primary/20 transition-colors"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
