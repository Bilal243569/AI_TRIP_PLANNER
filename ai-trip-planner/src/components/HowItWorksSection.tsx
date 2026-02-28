import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { MapPin, Sparkles, Plane, ArrowRight } from "lucide-react";

const steps = [
    {
        number: "01",
        icon: MapPin,
        title: "Enter Your Details",
        description: "Tell us your destination, travel dates, interests, and budget preferences.",
        color: "from-primary/20 to-primary/5",
    },
    {
        number: "02",
        icon: Sparkles,
        title: "AI Creates Your Plan",
        description: "Our AI analyzes thousands of data points to craft your perfect itinerary.",
        color: "from-accent/20 to-accent/5",
    },
    {
        number: "03",
        icon: Plane,
        title: "Explore & Enjoy",
        description: "Get a detailed day-by-day plan with activities, tips, and local phrases.",
        color: "from-[hsl(280,80%,60%)]/20 to-[hsl(280,80%,60%)]/5",
    },
];

const HowItWorksSection = () => {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
        },
    };

    return (
        <section id="how-it-works" className="py-20 sm:py-24 px-4 sm:px-6 relative">
            <div className="max-w-7xl mx-auto">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <span className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
                        Simple Process
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
                        <span className="text-foreground">How It </span>
                        <span className="gradient-text">Works</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
                        Three simple steps to your perfect trip. Our AI handles the hard work.
                    </p>
                </motion.div>

                {/* Steps */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative"
                >
                    {/* Connecting line (desktop only) */}
                    <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px bg-gradient-to-r from-primary/30 via-accent/30 to-[hsl(280,80%,60%)]/30 -translate-y-1/2 z-0" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            className="relative z-10"
                        >
                            <div className="glass-card-hover p-6 sm:p-8 text-center group h-full">
                                {/* Step number */}
                                <div className="relative mx-auto mb-6">
                                    <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${step.color} border border-primary/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500`}>
                                        <step.icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                                        {step.number}
                                    </div>
                                </div>

                                <h3 className="text-lg sm:text-xl font-semibold font-display text-foreground mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>

                            {/* Arrow between cards (desktop) */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:flex absolute -right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-20">
                                    <ArrowRight className="w-5 h-5 text-primary/40" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
