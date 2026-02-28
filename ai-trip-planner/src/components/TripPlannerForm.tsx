import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Calendar, 
  Heart, 
  Wallet, 
  Sparkles, 
  Loader2,
  Plane
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface TripPlannerFormProps {
  onPlanGenerated: (plan: TripPlan) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export interface TripPlan {
  destination: string;
  days: number;
  itinerary: DayPlan[];
  budget: string;
  tips: string[];
  phrases: { phrase: string; meaning: string }[];
}

interface DayPlan {
  day: number;
  title: string;
  activities: Activity[];
}

interface Activity {
  time: string;
  name: string;
  description: string;
  cost?: string;
}

const TripPlannerForm = ({ onPlanGenerated, isLoading, setIsLoading }: TripPlannerFormProps) => {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [interests, setInterests] = useState("");
  const [budget, setBudget] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!destination || !days || !interests || !budget) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to generate your trip plan.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Execute the n8n workflow
      const response = await fetch("https://bk4488462.app.n8n.cloud/webhook-test/ef4aedc7-dcb4-4815-8349-b1fbe40a69d9", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination,
          days: parseInt(days),
          interests,
          budget,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate trip plan");
      }

      const data = await response.json();
      
      // Parse the response - the n8n workflow returns the trip plan
      const plan: TripPlan = {
        destination,
        days: parseInt(days),
        itinerary: data.itinerary || [],
        budget: data.estimated_budget || budget,
        tips: data.tips || [],
        phrases: data.phrases || [],
      };

      onPlanGenerated(plan);

      toast({
        title: "Trip Plan Generated!",
        description: `Your ${days}-day adventure to ${destination} is ready.`,
      });
    } catch (error) {
      console.error("Error generating trip plan:", error);
      toast({
        title: "Error",
        description: "Failed to generate trip plan. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formFields = [
    {
      icon: MapPin,
      label: "Destination",
      placeholder: "Where do you want to go?",
      value: destination,
      onChange: setDestination,
      type: "text",
    },
    {
      icon: Calendar,
      label: "Duration",
      placeholder: "Number of days",
      value: days,
      onChange: setDays,
      type: "number",
    },
    {
      icon: Heart,
      label: "Interests",
      placeholder: "e.g., beaches, culture, food...",
      value: interests,
      onChange: setInterests,
      type: "text",
    },
    {
      icon: Wallet,
      label: "Budget",
      placeholder: "e.g., $1000, medium, luxury...",
      value: budget,
      onChange: setBudget,
      type: "text",
    },
  ];

  return (
    <section id="planner" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            AI Trip Planner
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            <span className="text-foreground">Plan Your Perfect</span>
            <br />
            <span className="gradient-text">Adventure</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Tell us about your dream trip, and our AI will create a personalized itinerary just for you.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass-card p-8 md:p-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {formFields.map((field, index) => (
              <motion.div
                key={field.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <field.icon className="w-4 h-4 text-primary" />
                  {field.label}
                </label>
                <Input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="bg-secondary/50"
                  min={field.type === "number" ? "1" : undefined}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            whileHover={{ scale: isLoading ? 1 : 1.02 }}
            whileTap={{ scale: isLoading ? 1 : 0.98 }}
          >
            <Button
              type="submit"
              variant="glow"
              size="xl"
              className="w-full"
              disabled={isLoading}
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Your Adventure...
                  </motion.div>
                ) : (
                  <motion.div
                    key="submit"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Generate Trip Plan
                    <Plane className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
};

export default TripPlannerForm;
