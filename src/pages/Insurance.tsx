import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, CheckCircle, ArrowRight, Phone } from "lucide-react";

const insurancePartners = [
  "NHIF (National Hospital Insurance Fund)",
  "Jubilee Insurance",
  "AAR Insurance",
  "UAP Old Mutual",
  "Britam Insurance",
  "CIC Insurance",
  "Madison Insurance",
  "Resolution Insurance",
  "APA Insurance",
  "GA Insurance",
  "Sanlam Insurance",
  "MUA Insurance",
  "Pacis Insurance",
  "First Assurance",
  "Heritage Insurance",
  "Jubilee Allianz",
];

const Insurance = () => (
  <div className="min-h-screen pt-32 pb-12">
    <div className="container mx-auto px-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-primary font-medium mb-4">
          <Shield className="w-4 h-4" />
          Insurance Covers
        </span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          Our <span className="text-gradient">Insurance Partners</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          We offer comprehensive inpatient and outpatient medical insurance covers geared to suit various 
          medical needs. We accept NHIF and all major insurance providers in Kenya.
        </p>
      </motion.div>

      {/* NHIF highlight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-8 md:p-12 mb-12 border-primary/20"
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 glow-primary">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold mb-3">NHIF Accredited Facility</h2>
            <p className="text-muted-foreground mb-4">
              Sinai Hospital is fully accredited by NHIF for both inpatient and outpatient services. 
              Use your NHIF card for consultations, maternity services, lab tests, and more.
            </p>
            <div className="space-y-2">
              {["Outpatient services", "Inpatient services", "Maternity cover", "Surgical procedures"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-40 h-40 rounded-3xl bg-primary/10 flex items-center justify-center">
              <span className="font-display text-4xl font-bold text-primary">NHIF</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Partners grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="font-display text-2xl font-bold text-center mb-8">
          Accredited Insurance Partners
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {insurancePartners.map((partner, i) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl p-4 flex items-center gap-3 hover:border-primary/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">{partner}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-10 md:p-14 text-center"
      >
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
          Don't See Your Insurance?
        </h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Contact us to confirm if your insurance provider is accepted. We are continuously adding new partners.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="tel:+254700123456"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-foreground font-semibold hover:bg-secondary/80 transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call: +254 700 123 456
          </a>
        </div>
      </motion.div>
    </div>
  </div>
);

export default Insurance;
