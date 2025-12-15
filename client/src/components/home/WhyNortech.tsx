import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Factory, Award, ShieldCheck, Wrench, Ruler, Clock } from "lucide-react";

const features = [
  {
    icon: Factory,
    title: "In-House Manufacturing",
    description: "Complete control over quality with our own production facility in Mumbai.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "100+ successful installations across residential and commercial projects.",
  },
  {
    icon: ShieldCheck,
    title: "Safety-First Design",
    description: "Multiple safety locks, limit switches, and emergency features as standard.",
  },
  {
    icon: Wrench,
    title: "Low Maintenance",
    description: "Robust engineering means minimal upkeep and long service life.",
  },
  {
    icon: Ruler,
    title: "Custom Sizing",
    description: "Systems tailored to your site conditions and vehicle requirements.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Reliable project timelines with dedicated installation teams.",
  },
];

export function WhyNortech() {
  return (
    <section className="py-16 lg:py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-why-title">
            Why Choose NOR-TECH
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Engineering excellence backed by years of experience in automated parking solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-background border-border"
              data-testid={`card-why-${index}`}
            >
              <CardHeader className="p-6">
                <div className="w-11 h-11 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
