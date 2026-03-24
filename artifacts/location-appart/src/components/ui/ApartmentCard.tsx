import { Link } from "wouter";
import { MapPin, Star, Heart, BedDouble, Maximize, Home, Key } from "lucide-react";
import { type Apartment } from "@/lib/mock-data";
import { useState } from "react";

interface ApartmentCardProps {
  apartment: Apartment;
  mode?: "court" | "long";
}

export function ApartmentCard({ apartment, mode = "court" }: ApartmentCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const showLong = mode === "long" && apartment.monthlyPrice;

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
  };

  return (
    <Link href={`/appartements/${apartment.id}?mode=${mode}`}>
      <div className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full cursor-pointer">

        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={apartment.images[0]}
            alt={apartment.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {apartment.host.superhost && (
              <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-foreground shadow-sm">
                Superhost
              </span>
            )}
            {showLong && apartment.furnished !== undefined && (
              <span className="bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white shadow-sm flex items-center gap-1">
                {apartment.furnished ? <Key className="w-3 h-3" /> : <Home className="w-3 h-3" />}
                {apartment.furnished ? "Meublé" : "Non meublé"}
              </span>
            )}
          </div>
          <button
            onClick={toggleFavorite}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:text-primary hover:scale-110 transition-all shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-primary text-primary" : ""}`} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-display font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {apartment.title}
            </h3>
            <div className="flex items-center gap-1 text-sm font-medium shrink-0">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{apartment.rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="line-clamp-1">{apartment.location.neighborhood}, {apartment.location.city}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1.5">
              <Maximize className="w-4 h-4" />
              <span>{apartment.surface} m²</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-border"></div>
            <div className="flex items-center gap-1.5">
              <BedDouble className="w-4 h-4" />
              <span>{apartment.bedrooms > 0 ? `${apartment.bedrooms} ch.` : "Studio"}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-border"></div>
            <span>{apartment.type}</span>
          </div>

          <div className="mt-auto pt-4 border-t border-border flex justify-between items-center">
            {showLong ? (
              <div>
                <span className="text-xl font-bold text-foreground">{apartment.monthlyPrice?.toLocaleString("fr-FR")}€</span>
                <span className="text-muted-foreground text-sm"> / mois</span>
                {apartment.chargesIncluses && (
                  <span className="ml-2 text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full">Charges incluses</span>
                )}
              </div>
            ) : (
              <div>
                <span className="text-xl font-bold text-foreground">{apartment.price}€</span>
                <span className="text-muted-foreground text-sm"> / nuit</span>
              </div>
            )}
          </div>
        </div>

      </div>
    </Link>
  );
}
