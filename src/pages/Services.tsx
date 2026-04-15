import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Stethoscope, Baby, Heart, Eye, FlaskConical, Pill, Syringe, Shield,
  Scissors, Brain, Bone, Activity, ArrowRight, Microscope, Ear, Smile
} from "lucide-react";

const services = [
  { icon: Stethoscope, title: "General Consultation", description: "Comprehensive medical consultation and examination by qualified doctors for all age groups." },
  { icon: Brain, title: "Specialist Consultants", description: "Access to visiting specialists in neurology, dermatology, ENT, and more." },
  { icon: Stethoscope, title: "Specialist Clinics", description: "Dedicated specialist clinics for chronic disease management and follow-up care." },
  { icon: Baby, title: "Maternity Services", description: "Full maternity care including antenatal, delivery, and postnatal services in a comfortable environment." },
  { icon: Scissors, title: "Surgery", description: "Minor and major surgical procedures performed by experienced surgeons." },
  { icon: Syringe, title: "Vaccination", description: "Child immunization programs and adult vaccination services following MOH guidelines." },
  { icon: Baby, title: "Pediatrics", description: "Specialized healthcare for infants, children, and adolescents." },
  { icon: Heart, title: "Antenatal Care", description: "Comprehensive prenatal care including ultrasound, blood tests, and regular check-ups." },
  { icon: Baby, title: "Family Planning", description: "Counseling and provision of various family planning methods." },
  { icon: Smile, title: "Dental Services", description: "Complete dental care including fillings, extractions, cleaning, and cosmetic dentistry." },
  { icon: Eye, title: "Optical Services", description: "Eye examinations, vision testing, and prescription of corrective lenses." },
  { icon: FlaskConical, title: "Laboratory Services", description: "Full diagnostic laboratory with quick and accurate results for all medical tests." },
  { icon: Microscope, title: "Ultrasound", description: "Diagnostic ultrasound imaging for pregnancy monitoring and other medical conditions." },
  { icon: Pill, title: "Pharmacy", description: "Well-stocked pharmacy with affordable medication and prescription services." },
  { icon: Activity, title: "HIV Testing & Counseling", description: "Confidential HIV testing, counseling, and treatment support services." },
  { icon: Shield, title: "Emergency Care 24/7", description: "Round-the-clock emergency department for trauma and urgent medical conditions." },
  { icon: Bone, title: "Physiotherapy", description: "Rehabilitation and physical therapy services for recovery and mobility improvement." },
  { icon: Ear, title: "ENT Services", description: "Ear, nose, and throat consultations and treatment by visiting specialists." },
];

const Services = () => (
  <div className="min-h-screen pt-32 pb-12">
    {/* Hero Section with Medical Equipment Image */}
    <div className="relative -mx-6 mb-16 overflow-hidden rounded-b-3xl hidden sm:block">
      <img 
        src="/medical-equipment.svg" 
        alt="Medical Equipment and Services" 
        className="w-full h-auto object-cover max-h-80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40 rounded-b-3xl" />
    </div>

    <div className="container mx-auto px-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Our <span className="text-gradient">Medical Services</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
          We provide a full spectrum of healthcare services in the most flexible way. 
          We are open 24 hours so that your emergencies are also our priority.
        </p>
      </motion.div>

      {/* Services grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            className="glass rounded-2xl p-6 group hover:border-primary/30 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-primary transition-all">
              <service.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-2">{service.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-10 md:p-14 text-center"
      >
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
          Need Medical Attention?
        </h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Book an appointment with our qualified doctors or visit our emergency department for urgent care.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-foreground font-semibold hover:bg-secondary/80 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </motion.div>
    </div>
  </div>
);

export default Services;
