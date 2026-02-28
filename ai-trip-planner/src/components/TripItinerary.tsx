import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { 
  Clock, 
  DollarSign, 
  Lightbulb, 
  Languages,
  Calendar,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { TripPlan } from "./TripPlannerForm";

interface TripItineraryProps {
  plan: TripPlan | null;
}

const TripItinerary = ({ plan }: TripItineraryProps) => {
  if (!plan) return null;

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <AnimatePresence>
      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="py-16 px-6"
      >
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div variants={cardVariants} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Your Trip is Ready!
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-2">
              <span className="gradient-text">{plan.destination}</span>
            </h2>
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" />
              {plan.days} Day Adventure
            </p>
          </motion.div>

          {/* Itinerary Days */}
          <motion.div variants={containerVariants} className="space-y-6 mb-12">
            {plan.itinerary.map((day) => (
              <motion.div
                key={day.day}
                variants={cardVariants}
                className="glass-card-hover p-6 md:p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-primary font-bold font-display">
                      {day.day}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold font-display text-foreground">
                      Day {day.day}
                    </h3>
                    <p className="text-primary text-sm">{day.title}</p>
                  </div>
                </div>

                <div className="space-y-4 pl-4 border-l-2 border-border/50">
                  {day.activities.map((activity, actIndex) => (
                    <motion.div
                      key={actIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * actIndex }}
                      className="relative pl-6 pb-4 last:pb-0"
                    >
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary border-2 border-primary" />
                      
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 text-sm text-primary mb-1">
                            <Clock className="w-3 h-3" />
                            {activity.time}
                          </div>
                          <h4 className="font-medium text-foreground mb-1">
                            {activity.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {activity.description}
                          </p>
                        </div>
                        {activity.cost && (
                          <div className="flex items-center gap-1 text-sm text-primary shrink-0">
                            <DollarSign className="w-3 h-3" />
                            {activity.cost}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tips and Phrases Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Pro Tips */}
            {plan.tips.length > 0 && (
              <motion.div variants={cardVariants} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold font-display text-foreground">
                    Pro Tips
                  </h3>
                </div>
                <ul className="space-y-3">
                  {plan.tips.map((tip, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {tip}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Local Phrases */}
            {plan.phrases.length > 0 && (
              <motion.div variants={cardVariants} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Languages className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold font-display text-foreground">
                    Local Phrases
                  </h3>
                </div>
                <ul className="space-y-3">
                  {plan.phrases.map((phrase, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="text-sm"
                    >
                      <span className="text-primary font-medium">
                        "{phrase.phrase}"
                      </span>
                      <span className="text-muted-foreground"> — {phrase.meaning}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </motion.section>
    </AnimatePresence>
  );
};

export default TripItinerary;
