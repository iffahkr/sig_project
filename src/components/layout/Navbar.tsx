import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, BarChart3, Info, Home, Menu, X, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { path: "/", label: "Beranda" },
  { path: "/peta", label: "Peta" },
  { path: "/statistik", label: "Statistik" },
  { path: "/tentang", label: "Tentang" },
];

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`outline-gray-200/50
    fixed z-50 transition-all duration-350 ease-in-out
    left-1/2 -translate-x-1/2 mx-auto w-fit
    ${scrolled ? "top-4 rounded-full w-fit bg-card/40 backdrop-blur-xl shadow-lg border border-border px-4" : "top-2 w-[90%] max-w-7xl bg-card/80 backdrop-blur-md border border-border rounded-2xl"}
  `}
    >
      <nav
        className={`
    flex items-center h-16 justify-center
    ${scrolled ? "px-10" : "px-10"}
  `}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img src="./img/jclean.png" alt="Logo" width={60} />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1 ml-16">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  className={`relative px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}                                
                >
                  <span className="font-medium text-sm">{item.label}</span>
                  {isActive && <motion.div className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full" layoutId="navbar-indicator" transition={{ type: "spring", stiffness: 500, damping: 30 }} />}
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <Button variant="ghost" size="icon" className="xl:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (                                                                                                                                                                            
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="md:hidden bg-card border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)}>
                  <div className={`px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
                    <span className="font-medium">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}
    </header>
  );
}
