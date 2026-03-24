import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, User, PlusCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Is home page and at the top? (Used for transparent navbar logic if desired, keeping it clean white for now)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Appartements", path: "/appartements" },
    { name: "À propos", path: "#" },
    { name: "Contact", path: "#" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-display font-bold text-xl transition-transform group-hover:scale-105">
              LA
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">LocAppart</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.path ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              href="/connexion"
              className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors px-4 py-2"
            >
              <User className="w-4 h-4" />
              Connexion
            </Link>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-white text-sm font-medium hover:bg-primary transition-colors shadow-md hover:shadow-lg">
              <PlusCircle className="w-4 h-4" />
              Publier une annonce
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-border md:hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-medium p-2 rounded-lg ${
                    location === link.path ? "bg-primary/10 text-primary" : "text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-border my-2" />
              <Link 
                href="/connexion"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 text-lg font-medium text-foreground p-2"
              >
                <User className="w-5 h-5" />
                Connexion / Inscription
              </Link>
              <button className="flex items-center justify-center gap-2 w-full mt-2 py-3 rounded-xl bg-primary text-white font-medium">
                <PlusCircle className="w-5 h-5" />
                Publier une annonce
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
