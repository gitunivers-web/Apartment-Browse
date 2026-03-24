import { useState } from "react";
import { SlidersHorizontal, ChevronDown, Search, Moon, Building2, Home, Key } from "lucide-react";
import { useSearch, useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ApartmentCard } from "@/components/ui/ApartmentCard";
import { allApartments, AMENITIES_LIST, APARTMENT_TYPES } from "@/lib/mock-data";

const PER_PAGE = 12;

export default function Listing() {
  const search = useSearch();
  const [, setLocation] = useLocation();
  const params = new URLSearchParams(search);
  const urlMode = params.get("mode") === "long" ? "long" : "court";

  const [rentalMode, setRentalMode] = useState<"court" | "long">(urlMode);
  const [priceRange, setPriceRange] = useState(rentalMode === "long" ? 3000 : 500);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [onlyFurnished, setOnlyFurnished] = useState(false);
  const [onlyCharges, setOnlyCharges] = useState(false);
  const [page, setPage] = useState(1);

  const switchMode = (m: "court" | "long") => {
    setRentalMode(m);
    setPriceRange(m === "long" ? 3000 : 500);
    setSelectedTypes([]);
    setSelectedAmenities([]);
    setOnlyFurnished(false);
    setOnlyCharges(false);
    setPage(1);
    setLocation(`/appartements?mode=${m}`);
  };

  const filteredApartments = allApartments.filter(apt => {
    if (apt.rentalMode !== rentalMode && apt.rentalMode !== "both") return false;
    const price = rentalMode === "long" ? (apt.monthlyPrice ?? 0) : apt.price;
    if (price > priceRange) return false;
    if (selectedTypes.length > 0 && !selectedTypes.includes(apt.type)) return false;
    if (selectedAmenities.length > 0 && !selectedAmenities.every(a => apt.amenities.includes(a))) return false;
    if (rentalMode === "long" && onlyFurnished && !apt.furnished) return false;
    if (rentalMode === "long" && onlyCharges && !apt.chargesIncluses) return false;
    return true;
  });

  const toggleType = (t: string) => setSelectedTypes(p => p.includes(t) ? p.filter(x => x !== t) : [...p, t]);
  const toggleAmenity = (a: string) => setSelectedAmenities(p => p.includes(a) ? p.filter(x => x !== a) : [...p, a]);

  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="py-6 border-b border-border mb-8">
            {/* Mode switcher */}
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={() => switchMode("court")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border transition-all ${
                  rentalMode === "court"
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-card border-border text-muted-foreground hover:border-primary/40"
                }`}
              >
                <Moon className="w-4 h-4" /> Courte durée
              </button>
              <button
                onClick={() => switchMode("long")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border transition-all ${
                  rentalMode === "long"
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-card border-border text-muted-foreground hover:border-primary/40"
                }`}
              >
                <Building2 className="w-4 h-4" /> Longue durée
              </button>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-display font-bold text-foreground">
                  {rentalMode === "court" ? "Appartements à louer" : "Location longue durée"}
                </h1>
                <p className="text-muted-foreground mt-1">{filteredApartments.length} logement{filteredApartments.length > 1 ? "s" : ""} disponible{filteredApartments.length > 1 ? "s" : ""}</p>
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
          </div>

          <div className="flex flex-col lg:flex-row gap-8">

            {/* SIDEBAR */}
            <aside className="hidden lg:block w-72 shrink-0">
              <div className="sticky top-28 space-y-8 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">

                {/* Price */}
                <div>
                  <h3 className="font-bold text-lg mb-4">
                    {rentalMode === "court" ? "Prix par nuit" : "Loyer mensuel"}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Maximum : <span className="font-semibold text-foreground">{priceRange.toLocaleString("fr-FR")}€</span>
                  </p>
                  <input
                    type="range"
                    min={rentalMode === "long" ? "500" : "50"}
                    max={rentalMode === "long" ? "5000" : "1000"}
                    step={rentalMode === "long" ? "100" : "10"}
                    value={priceRange}
                    onChange={e => setPriceRange(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>{rentalMode === "long" ? "500€" : "50€"}</span>
                    <span>{rentalMode === "long" ? "5 000€+" : "1 000€+"}</span>
                  </div>
                </div>

                <hr className="border-border" />

                {/* Long-term specific filters */}
                {rentalMode === "long" && (
                  <>
                    <div>
                      <h3 className="font-bold text-lg mb-4">Type de location</h3>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <div className="relative w-5 h-5 rounded border border-border group-hover:border-primary transition-colors flex items-center justify-center">
                            <input type="checkbox" className="peer appearance-none w-full h-full cursor-pointer" checked={onlyFurnished} onChange={e => setOnlyFurnished(e.target.checked)} />
                            <div className="absolute inset-0 bg-primary scale-0 peer-checked:scale-100 rounded-[2px] transition-transform duration-200"></div>
                          </div>
                          <span className="flex items-center gap-2"><Key className="w-4 h-4 text-muted-foreground" /> Meublé uniquement</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <div className="relative w-5 h-5 rounded border border-border group-hover:border-primary transition-colors flex items-center justify-center">
                            <input type="checkbox" className="peer appearance-none w-full h-full cursor-pointer" checked={!onlyFurnished} onChange={e => setOnlyFurnished(!e.target.checked)} />
                            <div className="absolute inset-0 bg-primary scale-0 peer-checked:scale-100 rounded-[2px] transition-transform duration-200"></div>
                          </div>
                          <span className="flex items-center gap-2"><Home className="w-4 h-4 text-muted-foreground" /> Non meublé</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-4">Charges</h3>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative w-5 h-5 rounded border border-border group-hover:border-primary transition-colors flex items-center justify-center">
                          <input type="checkbox" className="peer appearance-none w-full h-full cursor-pointer" checked={onlyCharges} onChange={e => setOnlyCharges(e.target.checked)} />
                          <div className="absolute inset-0 bg-primary scale-0 peer-checked:scale-100 rounded-[2px] transition-transform duration-200"></div>
                        </div>
                        <span>Charges incluses</span>
                      </label>
                    </div>

                    <hr className="border-border" />
                  </>
                )}

                {/* Type */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Type de logement</h3>
                  <div className="space-y-3">
                    {APARTMENT_TYPES.map(type => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative w-5 h-5 rounded border border-border group-hover:border-primary transition-colors flex items-center justify-center">
                          <input type="checkbox" className="peer appearance-none w-full h-full cursor-pointer" checked={selectedTypes.includes(type)} onChange={() => toggleType(type)} />
                          <div className="absolute inset-0 bg-primary scale-0 peer-checked:scale-100 rounded-[2px] transition-transform duration-200"></div>
                        </div>
                        <span>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <hr className="border-border" />

                {/* Amenities */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Équipements</h3>
                  <div className="space-y-3">
                    {AMENITIES_LIST.slice(0, 6).map(amenity => (
                      <label key={amenity} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative w-5 h-5 rounded border border-border group-hover:border-primary transition-colors flex items-center justify-center">
                          <input type="checkbox" className="peer appearance-none w-full h-full cursor-pointer" checked={selectedAmenities.includes(amenity)} onChange={() => toggleAmenity(amenity)} />
                          <div className="absolute inset-0 bg-primary scale-0 peer-checked:scale-100 rounded-[2px] transition-transform duration-200"></div>
                        </div>
                        <span>{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>

              </div>
            </aside>

            {/* GRID */}
            <div className="flex-1">
              {filteredApartments.length > 0 ? (
                <>
                  {/* Result count */}
                  <p className="text-sm text-muted-foreground mb-4">
                    Affichage {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filteredApartments.length)} sur {filteredApartments.length} logements
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredApartments.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(apt => (
                      <ApartmentCard key={apt.id} apartment={apt} mode={rentalMode} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {(() => {
                    const totalPages = Math.ceil(filteredApartments.length / PER_PAGE);
                    const pages: (number | "...")[] = [];
                    if (totalPages <= 7) {
                      for (let p = 1; p <= totalPages; p++) pages.push(p);
                    } else {
                      pages.push(1);
                      if (page > 3) pages.push("...");
                      for (let p = Math.max(2, page - 1); p <= Math.min(totalPages - 1, page + 1); p++) pages.push(p);
                      if (page < totalPages - 2) pages.push("...");
                      pages.push(totalPages);
                    }
                    return (
                      <div className="flex justify-center mt-12 gap-2 flex-wrap">
                        <button
                          onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                          disabled={page === 1}
                          className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-40"
                        >&lt;</button>

                        {pages.map((p, idx) =>
                          p === "..." ? (
                            <span key={`dots-${idx}`} className="w-10 h-10 flex items-center justify-center text-muted-foreground">…</span>
                          ) : (
                            <button
                              key={p}
                              onClick={() => { setPage(p as number); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                              className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-colors ${page === p ? "bg-primary text-white shadow-md" : "border border-border hover:bg-muted"}`}
                            >{p}</button>
                          )
                        )}

                        <button
                          onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                          disabled={page === totalPages}
                          className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-40"
                        >&gt;</button>
                      </div>
                    );
                  })()}
                </>
              ) : (
                <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
                  <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Aucun résultat</h3>
                  <p className="text-muted-foreground">Modifiez vos filtres pour voir plus de logements.</p>
                  <button
                    onClick={() => { setPriceRange(rentalMode === "long" ? 3000 : 500); setSelectedTypes([]); setSelectedAmenities([]); setOnlyFurnished(false); setOnlyCharges(false); setPage(1); }}
                    className="mt-6 px-6 py-3 bg-primary/10 text-primary font-bold rounded-xl hover:bg-primary/20 transition-colors"
                  >
                    Réinitialiser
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
