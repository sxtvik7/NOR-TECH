import { Link } from "wouter";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Layers, ArrowUpDown, Building, Grid3X3 } from "lucide-react";

const solutions = [
  {
    id: "stacker",
    title: "Stacker Parking",
    description: "Vertical car stacking system ideal for doubling parking capacity in limited space. Hydraulic-powered for reliable operation.",
    icon: Layers,
    href: "/solutions#stacker",
  },
  {
    id: "cantilever",
    title: "Cantilever Parking",
    description: "Space-efficient design with no columns between parking spaces. Perfect for residential buildings and tight urban plots.",
    icon: ArrowUpDown,
    href: "/solutions#cantilever",
  },
  {
    id: "three-level",
    title: "3 Level Parking",
    description: "Triple your parking capacity with our pit-based or stack configurations. Engineered for commercial and high-density projects.",
    icon: Building,
    href: "/solutions#three-level",
  },
  {
    id: "puzzle",
    title: "Puzzle Parking",
    description: "Automated sliding and lifting system that maximizes space utilization. Independent access to any vehicle without moving others.",
    icon: Grid3X3,
    href: "/solutions#puzzle",
  },
];

export function SolutionCards() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-solutions-title">
            Our Parking Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Engineered solutions designed to maximize space efficiency while ensuring safety and reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution) => (
            <Link key={solution.id} href={solution.href}>
              <Card 
                className="h-full hover-elevate cursor-pointer transition-shadow duration-200"
                data-testid={`card-solution-${solution.id}`}
              >
                <CardHeader className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                    <solution.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">{solution.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {solution.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
