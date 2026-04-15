import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, Bot, CalendarDays, Menu, X, Phone, Stethoscope, Shield, Building, Info } from "lucide-react";
import { useState } from "react";

const navItems = [
  { path: "/", label: "Home", icon: Activity },
  { path: "/about", label: "About Us", icon: Info },
  { path: "/services", label: "Services", icon: Stethoscope },
  { path: "/insurance", label: "Insurance", icon: Shield },
  { path: "/booking", label: "Book Appointment", icon: CalendarDays },
  { path: "/ai-assistant", label: "MediAI", icon: Bot },
  { path: "/contact", label: "Contact", icon: Phone },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-xs py-1.5">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>📍 Ongata Rongai, Kajiado County, Kenya</span>
            <span className="hidden sm:inline">📞 +254 700 123 456</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">🕐 Open 24/7</span>
            <Link to="/dashboard" className="hover:underline">Patient Portal</Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="glass">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">+</span>
            </div>
            <div>
              <span className="font-display font-bold text-lg text-foreground block leading-tight">
                Sinai <span className="text-primary">Hospital</span>
              </span>
              <span className="text-[10px] text-muted-foreground leading-none">Ongata Rongai</span>
            </div>
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-primary/10 rounded-xl"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Emergency button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+254700123456"
              className="px-4 py-2 rounded-xl bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              🚨 Emergency
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-foreground"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-b-2xl p-4 lg:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
          <a
            href="tel:+254700123456"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-destructive"
          >
            🚨 Emergency: +254 700 123 456
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
