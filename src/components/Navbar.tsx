import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, Bot, CalendarDays, Menu, X, Phone, Stethoscope, Shield, Info, LogOut, User, Calendar } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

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
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { patient, isAuthenticated, logout } = useAuth();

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
            {isAuthenticated ? (
              <Link to="/profile" className="hover:underline">My Profile</Link>
            ) : (
              <Link to="/login" className="hover:underline">Patient Portal</Link>
            )}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="glass">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 flex-shrink-0">
              <img src="/sinai-logo.svg" alt="Sinai Hospital" className="w-full h-full" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-foreground block leading-tight">
                Sinai <span className="text-primary">Hospital</span>
              </span>
              <span className="text-[10px] text-muted-foreground leading-none">Quality Healthcare 24/7</span>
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

          {/* Auth buttons / User menu */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-secondary/50 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{patient?.firstName}</span>
                  <X className={`w-4 h-4 transition-transform ${userMenuOpen ? "rotate-45" : ""}`} />
                </button>

                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full right-0 mt-2 bg-background rounded-xl border border-border shadow-lg overflow-hidden w-48"
                  >
                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-secondary transition-colors"
                    >
                      <User className="w-4 h-4" />
                      My Profile
                    </Link>
                    <Link
                      to="/appointments"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-secondary transition-colors"
                    >
                      <Calendar className="w-4 h-4" />
                      Appointments
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 text-sm hover:bg-secondary transition-colors flex items-center gap-2 text-red-600"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl glass text-foreground hover:bg-secondary/50 transition-colors text-sm font-medium"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Sign Up
                </Link>
              </>
            )}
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

          {isAuthenticated && (
            <>
              <div className="my-3 border-t border-border" />
              <Link
                to="/profile"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-primary"
              >
                <User className="w-4 h-4" />
                My Profile
              </Link>
              <Link
                to="/appointments"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <Calendar className="w-4 h-4" />
                Appointments
              </Link>
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </>
          )}

          {!isAuthenticated && (
            <>
              <div className="my-3 border-t border-border" />
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-primary"
              >
                Sign Up
              </Link>
            </>
          )}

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
