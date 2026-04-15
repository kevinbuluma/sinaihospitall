import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bot, CalendarDays, Shield, Zap, ArrowRight } from "lucide-react";
import HospitalScene from "@/components/HospitalScene";

const features = [
  {
    icon: Bot,
    title: "AI Health Assistant",
    description: "Describe symptoms, get instant guidance and doctor recommendations.",
  },
  {
    icon: CalendarDays,
    title: "Smart Booking",
    description: "Find the right doctor and book in seconds with intelligent scheduling.",
  },
  {
    icon: Shield,
    title: "Secure Records",
    description: "Your health data is encrypted and accessible only to you.",
  },
  {
    icon: Zap,
    title: "Instant Triage",
    description: "Priority assessment to ensure urgent cases are handled first.",
  },
];

const Index = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-60">
        <HospitalScene />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-primary font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
              AI-Powered Healthcare
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              The Future of
              <br />
              <span className="text-gradient">Healthcare</span>
              <br />
              is Here
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              Experience intelligent medical care with 3D visualization, AI-powered diagnostics, and seamless appointment booking.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/ai-assistant"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-foreground font-semibold hover:bg-secondary/80 transition-colors"
              >
                <Bot className="w-4 h-4" />
                Talk to MediAI
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Intelligent <span className="text-gradient">Healthcare</span> Platform
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Combining cutting-edge AI with intuitive design to transform your medical experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 group hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-primary transition-all">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Health?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Join thousands who trust MediSphere AI for smarter, faster healthcare.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity glow-primary"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </div>
);

export default Index;
