import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="bg-secondary border-t border-border">
    <div className="container mx-auto px-6 py-12">
      <div className="grid md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">+</span>
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Sinai <span className="text-primary">Hospital</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A client-oriented hospital offering high quality, affordable and accessible healthcare services to families in Ongata Rongai and beyond.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-semibold text-foreground mb-4">Quick Links</h4>
          <div className="space-y-2">
            {[
              { label: "About Us", path: "/about" },
              { label: "Our Services", path: "/services" },
              { label: "Insurance Covers", path: "/insurance" },
              { label: "Book Appointment", path: "/booking" },
              { label: "Contact Us", path: "/contact" },
            ].map((link) => (
              <Link key={link.path} to={link.path} className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-semibold text-foreground mb-4">Our Services</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Outpatient & Inpatient</p>
            <p>Maternity & Antenatal</p>
            <p>Laboratory & Pharmacy</p>
            <p>Dental & Optical</p>
            <p>Pediatrics & Vaccination</p>
            <p>24/7 Emergency Care</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-semibold text-foreground mb-4">Contact Info</h4>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-primary mt-0.5" />
              <span>Magadi Road, Ongata Rongai,<br />Kajiado County, Kenya</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>+254 700 123 456</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <span>info@sinaihospital.co.ke</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>Open 24 Hours / 7 Days</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sinai Hospital, Ongata Rongai. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          <a href="#" className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
            <Facebook className="w-4 h-4" />
          </a>
          <a href="#" className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
