import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Sarah M.",
        initials: "SM",
        destination: "Paris, France",
        rating: 5,
        text: "TripAI planned a 5-day Paris trip that was absolutely magical. Every restaurant and spot was a hidden gem. I never would have found them on my own!",
        gradientFrom: "from-primary/30",
        gradientTo: "to-accent/20",
    },
    {
        name: "James K.",
        initials: "JK",
        destination: "Tokyo, Japan",
        rating: 5,
        text: "The AI understood my interests perfectly. The budget breakdown was spot-on and the local phrases section saved me multiple times. Incredible tool!",
        gradientFrom: "from-accent/30",
        gradientTo: "to-[hsl(280,80%,60%)]/20",
    },
    {
        name: "Amira R.",
        initials: "AR",
        destination: "Bali, Indonesia",
        rating: 5,
        text: "I was skeptical at first, but the itinerary was so thoughtfully crafted. From sunrise hikes to sunset temples — every moment was perfectly timed.",
        gradientFrom: "from-[hsl(280,80%,60%)]/30",
        gradientTo: "to-primary/20",
    },
];

const TestimonialsSection = () => {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
        },
    };

    return (
        <section className="py-20 sm:py-24 px-4 sm:px-6 relative">
            <div className="max-w-7xl mx-auto">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                        Trusted by Travelers
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
                        <span className="text-foreground">What Travelers </span>
                        <span className="gradient-text">Say</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
                        Join thousands of happy travelers who planned their dream trips with AI.
                    </p>
                </motion.div>

                {/* Testimonials grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -6, transition: { duration: 0.3 } }}
                            className="glass-card-hover p-6 group relative"
                        >
                            {/* Quote icon */}
                            <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Quote className="w-10 h-10 text-primary" />
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: testimonial.rating }).map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                                ))}
                            </div>

                            {/* Text */}
                            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                "{testimonial.text}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.gradientFrom} ${testimonial.gradientTo} flex items-center justify-center`}>
                                    <span className="text-xs font-bold text-foreground">{testimonial.initials}</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-xs text-primary">{testimonial.destination}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
