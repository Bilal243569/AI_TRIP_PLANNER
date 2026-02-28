import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { 
  Sparkles, 
  MapPin, 
  Wallet, 
  Languages, 
  Clock, 
  Shield 
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-Generated Itineraries",
    description: "Get personalized day-by-day plans tailored to your preferences and travel style.",
  },
  {
    icon: MapPin,
    title: "Smart Destinations",
    description: "Discover activities, restaurants, and hidden gems recommended by our AI.",
  },
  {
    icon: Wallet,
    title: "Budget Optimization",
    description: "Receive cost estimates and tips to maximize your travel budget.",
  },
  {
    icon: Languages,
    title: "Local Phrases",
    description: "Essential local phrases and cultural tips for authentic experiences.",
  },
  {
    icon: Clock,
    title: "Instant Results",
    description: "Get your complete travel plan in seconds, ready to use immediately.",
  },
  {
    icon: Shield,
    title: "Pro Travel Tips",
    description: "Expert advice and safety recommendations for every destination.",
  },
];

const FeaturesSection = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            Core Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            <span className="text-foreground">Deploying Advanced</span>
            <br />
            <span className="gradient-text">Tech For Smart Travel</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our AI analyzes thousands of data points to create the perfect travel experience for you.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="glass-card-hover p-6 group"
            >
              <div className="relative mb-5">
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <motion.div
                  className="absolute -inset-2 rounded-xl bg-primary/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity"
                />
              </div>
              
              <h3 className="text-lg font-semibold font-display text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
