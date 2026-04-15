import { motion } from "framer-motion";
import { Heart, Users, Award, Target, CheckCircle, Building } from "lucide-react";

const values = [
  { icon: Heart, title: "Compassion", description: "We treat every patient with dignity, empathy and genuine care." },
  { icon: Users, title: "Community", description: "We are committed to the welfare of our neighbours in Ongata Rongai and beyond." },
  { icon: Award, title: "Excellence", description: "We strive for the highest standards in healthcare delivery." },
  { icon: Target, title: "Accessibility", description: "Affordable healthcare services accessible to all families." },
];

const About = () => (
  <div className="min-h-screen pt-32 pb-12">
    {/* Hero Section with Image */}
    <div className="relative -mx-6 mb-20 overflow-hidden rounded-b-3xl">
      <img 
        src="/hero-illustration.svg" 
        alt="Sinai Hospital Facility" 
        className="w-full h-auto object-cover max-h-96"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40 rounded-b-3xl" />
    </div>

    <div className="container mx-auto px-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-primary font-medium mb-4">
          <Building className="w-4 h-4" />
          About Sinai Hospital
        </span>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Delivering <span className="text-gradient">Quality Healthcare</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          A responsible organisation committed to the welfare of our community in Ongata Rongai, Kajiado County.
        </p>
      </motion.div>

      {/* About content */}
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-xl sm:text-2xl font-bold mb-4">Who We Are</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Sinai Hospital is a leading healthcare facility located along Magadi Road in Ongata Rongai, Kajiado County. 
              We have been serving the community for over 15 years, providing comprehensive medical services to individuals 
              and families.
            </p>
            <p>
              We are a client-oriented, responsible hospital offering high quality, affordable and acceptable healthcare 
              services. Our team of qualified doctors, nurses, and specialists work tirelessly to ensure every patient 
              receives the best possible care.
            </p>
            <p>
              We are a responsible organisation committed to the welfare of our neighbours and environment as we 
              conduct our business. We are open 24 hours so that your emergencies are also our priority.
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-2xl font-bold mb-4">Our Mission</h2>
          <div className="glass rounded-2xl p-6 mb-6">
            <p className="text-muted-foreground leading-relaxed">
              To provide high quality, affordable and accessible healthcare services to our community while maintaining 
              the highest standards of medical ethics and patient care.
            </p>
          </div>

          <h2 className="font-display text-2xl font-bold mb-4">Our Vision</h2>
          <div className="glass rounded-2xl p-6">
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted and preferred healthcare provider in Kajiado County and beyond, known for 
              excellence, compassion, and innovation in healthcare delivery.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Values */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
        <h2 className="font-display text-3xl font-bold text-center mb-10">
          Our <span className="text-gradient">Core Values</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Why choose us */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="glass rounded-3xl p-10 md:p-14">
          <h2 className="font-display text-3xl font-bold text-center mb-10">
            Why Choose <span className="text-gradient">Sinai Hospital</span>?
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "24/7 Emergency services",
              "NHIF and major insurance accepted",
              "Modern diagnostic equipment",
              "Qualified and experienced doctors",
              "Affordable healthcare for all",
              "Comprehensive maternity services",
              "Well-stocked pharmacy",
              "Convenient location in Ongata Rongai",
              "Full laboratory services",
              "Friendly and caring staff",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 py-2">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </div>
);

export default About;
