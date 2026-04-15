import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Bot, CalendarDays, Shield, ArrowRight, Stethoscope, Baby,
  Heart, Eye, FlaskConical, Pill, Syringe, Clock, Phone, MapPin,
  Users, Award, Building
} from "lucide-react";
import HospitalScene from "@/components/HospitalScene";

const services = [
  { icon: Stethoscope, title: "Outpatient Services", description: "General consultation, specialist clinics, and follow-up care." },
  { icon: Baby, title: "Maternity & Antenatal", description: "Comprehensive maternity care from prenatal to postnatal." },
  { icon: Heart, title: "Cardiology", description: "Heart health screening, ECG, and cardiac consultations." },
  { icon: FlaskConical, title: "Laboratory Services", description: "Full diagnostic lab with quick and accurate results." },
  { icon: Pill, title: "Pharmacy", description: "Well-stocked pharmacy with affordable medication." },
  { icon: Eye, title: "Dental & Optical", description: "Complete dental care and eye examination services." },
  { icon: Syringe, title: "Vaccination", description: "Child and adult immunization programs available." },
  { icon: Shield, title: "Emergency 24/7", description: "Round-the-clock emergency and trauma care." },
];

const stats = [
  { icon: Users, value: "50,000+", label: "Patients Served" },
  { icon: Stethoscope, value: "30+", label: "Specialist Doctors" },
  { icon: Award, value: "15+", label: "Years of Service" },
  { icon: Building, value: "24/7", label: "Emergency Care" },
];

const Index = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <HospitalScene />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />

      <div className="relative z-10 container mx-auto px-6 pt-20 sm:pt-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full glass text-xs sm:text-sm text-primary font-medium mb-4 sm:mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
              Trusted Healthcare in Ongata Rongai
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-4 sm:mb-6">
              Quality Health
              <br />
              <span className="text-gradient">Care For</span>
              <br />
              Your Family
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-md">
              A client-oriented hospital offering high quality, affordable and accessible healthcare services. We are open 24 hours for your emergencies.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center sm:justify-start gap-2 px-5 sm:px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center sm:justify-start gap-2 px-5 sm:px-6 py-3 rounded-xl glass text-foreground font-semibold hover:bg-secondary/80 transition-colors"
              >
                <Stethoscope className="w-4 h-4" />
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Quick Info Cards */}
    <section className="py-4 sm:py-6 -mt-16 sm:-mt-20 relative z-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {[
            { icon: MapPin, title: "Getting to the Hospital", desc: "Magadi Road, Ongata Rongai, Kajiado County", link: "/contact", linkText: "Get Directions" },
            { icon: Clock, title: "Emergency Help 24/7", desc: "Our emergency department is open round the clock", link: "tel:+254700123456", linkText: "Call Now" },
            { icon: CalendarDays, title: "Doctors Timetable", desc: "Qualified doctors available seven days a week", link: "/booking", linkText: "Book Appointment" },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass rounded-2xl p-4 sm:p-6 hover:border-primary/30 transition-colors"
            >
              <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <card.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-base sm:text-lg mb-2">{card.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3">{card.desc}</p>
              <Link to={card.link} className="text-xs sm:text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
                {card.linkText} <ArrowRight className="w-3 h-3" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 sm:w-7 h-6 sm:h-7 text-primary" />
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Clinical Services */}
    <section className="py-16 sm:py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-gradient">Clinical Services</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm sm:text-base">
            We provide a full spectrum of healthcare services to meet the needs of you and your family.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-4 sm:p-6 group hover:border-primary/30 transition-colors"
            >
              <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-primary transition-all">
                <service.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-base sm:text-lg mb-2">{service.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl glass text-primary font-semibold hover:bg-primary/10 transition-colors text-sm sm:text-base"
          >
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* AI Assistant promo */}
    <section className="py-12 sm:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-12 md:p-16 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative z-10 grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-4">
                <Bot className="w-4 h-4" />
                AI-Powered
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Talk to Our AI Health Assistant
              </h2>
              <p className="text-muted-foreground mb-6 text-sm sm:text-base">
                Describe your symptoms and get instant guidance on which department to visit and recommended doctors. Available 24/7 for your convenience.
              </p>
              <Link
                to="/ai-assistant"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary text-sm sm:text-base"
              >
                <Bot className="w-4 h-4" />
                Talk to MediAI
              </Link>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <div className="w-48 h-48 rounded-3xl bg-primary/10 flex items-center justify-center glow-primary">
                <Bot className="w-24 h-24 text-primary" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-12 sm:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-12 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Your Health is Our Priority
            </h2>
            <p className="text-muted-foreground mb-6 sm:mb-8 max-w-md mx-auto text-sm sm:text-base">
              Visit Sinai Hospital, Ongata Rongai for trusted medical care. We accept NHIF and all major insurance covers.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary text-sm sm:text-base"
              >
                Book Appointment
                <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
              </Link>
              <a
                href="tel:+254700123456"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-xl glass text-foreground font-semibold hover:bg-secondary/80 transition-colors text-sm sm:text-base"
              >
                <Phone className="w-4 sm:w-5 h-4 sm:h-5" />
                Call Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  </div>
);

export default Index;
