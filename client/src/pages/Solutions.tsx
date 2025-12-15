import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Check,
  Layers,
  ArrowUpDown,
  Building,
  Grid3X3,
  Zap,
  Shield,
  Gauge,
  Maximize,
} from "lucide-react";
import Seo from "@/seo/Seo";

const systems = [
  {
    id: "stacker",
    title: "Stacker Parking System (2-Level)",
    tagline: "Double your parking capacity",
    description:
      "A vertical car stacking system that allows two vehicles to be parked in the space of one. The upper platform lifts hydraulically, allowing the lower vehicle to be parked first, then the upper vehicle is placed on the raised platform.",
    icon: Layers,
    benefits: [
      "Doubles parking capacity instantly",
      "Hydraulic power for smooth, reliable operation",
      "Safety locks prevent accidental lowering",
      "Limit switches ensure precise positioning",
      "Low power consumption",
      "Minimal maintenance requirements",
    ],
    useCases: [
      "Residential buildings with limited parking",
      "Individual bungalows and villas",
      "Small commercial establishments",
      "Retrofit installations in existing structures",
    ],
    specs: {
      capacity: "2 cars",
      mechanism: "Hydraulic",
      power: "3-phase electrical",
    },
  },
  {
    id: "cantilever",
    title: "Cantilever Parking System",
    tagline: "No columns, maximum space",
    description:
      "A space-efficient design where the platform extends from one side without any supporting columns between parking spaces. This creates wider, more accessible parking bays and is ideal for sites where column-free parking is essential.",
    icon: ArrowUpDown,
    benefits: [
      "Column-free parking spaces",
      "Wider access for easier parking",
      "Suitable for larger vehicles",
      "Hydraulic lifting mechanism",
      "Safety interlocks and sensors",
      "Customizable platform dimensions",
    ],
    useCases: [
      "Tight urban plots with width constraints",
      "Projects requiring accessible parking",
      "Sites where column placement is restricted",
      "High-end residential projects",
    ],
    specs: {
      capacity: "2 cars",
      mechanism: "Hydraulic",
      power: "3-phase electrical",
    },
  },
  {
    id: "three-level-pit",
    title: "3 Level Parking with Pit",
    tagline: "Triple capacity with below-ground utilization",
    description:
      "A three-level system that utilizes a pit below ground level to accommodate three vehicles vertically. The middle platform sits at ground level, with one platform above and one in the pit. This maximizes vertical space usage.",
    icon: Building,
    benefits: [
      "Triple parking capacity",
      "Efficient use of vertical space",
      "Ground-level access to middle car",
      "Hydraulic precision control",
      "Multiple safety mechanisms",
      "Suitable for new construction projects",
    ],
    useCases: [
      "Commercial buildings with height restrictions",
      "New residential construction",
      "Projects with basement excavation",
      "High-density urban developments",
    ],
    specs: {
      capacity: "3 cars",
      mechanism: "Hydraulic",
      power: "3-phase electrical",
    },
  },
  {
    id: "three-level-stack",
    title: "3 Level Stack Parking",
    tagline: "Above-ground triple stacking",
    description:
      "A fully above-ground three-level system that stacks three vehicles vertically without requiring a pit. Suitable for sites where excavation is not feasible or cost-effective.",
    icon: Building,
    benefits: [
      "No pit excavation required",
      "Triple parking capacity above ground",
      "Faster installation timeline",
      "Robust steel structure",
      "Safety locks at each level",
      "Independent platform operation",
    ],
    useCases: [
      "Existing buildings without basement",
      "Sites with high water table",
      "Retrofitting older properties",
      "Temporary parking installations",
    ],
    specs: {
      capacity: "3 cars",
      mechanism: "Electro-Mechanical",
      power: "3-phase electrical",
    },
  },
  {
    id: "puzzle",
    title: "Puzzle Parking System",
    tagline: "Automated multi-level access",
    description:
      "An automated system combining horizontal sliding and vertical lifting movements. Vehicles can be accessed independently without moving other cars. A vacant space allows the puzzle-like movement of platforms to retrieve any vehicle.",
    icon: Grid3X3,
    benefits: [
      "Independent vehicle access",
      "Fully automated operation",
      "High space efficiency (up to 50% more cars)",
      "No attendant required",
      "Multiple safety sensors",
      "PLC-controlled precision",
    ],
    useCases: [
      "Large commercial complexes",
      "Shopping malls and office buildings",
      "High-rise residential projects",
      "Public parking facilities",
    ],
    specs: {
      capacity: "Multiple (customizable)",
      mechanism: "Electro-Mechanical",
      power: "3-phase electrical",
    },
  },
];

const keyFeatures = [
  {
    icon: Shield,
    label: "Safety Locks",
    description: "Multiple interlocks prevent accidents",
  },
  { icon: Zap, label: "Low Power", description: "Energy-efficient operation" },
  {
    icon: Gauge,
    label: "Reliable",
    description: "Hydraulic/electro-mechanical durability",
  },
  {
    icon: Maximize,
    label: "Space Efficient",
    description: "Maximize parking capacity",
  },
];

export default function Solutions() {
  return (
    <>
      <main className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h1
              className="text-4xl lg:text-5xl font-bold text-foreground mb-6"
              data-testid="text-solutions-title"
            >
              Parking Solutions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our range of hydraulic and electro-mechanical car parking
              systems. Each solution is engineered for specific requirements and
              site conditions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {keyFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-muted/50 rounded-md"
                data-testid={`feature-${index}`}
              >
                <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center shrink-0">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">
                    {feature.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-16 lg:space-y-24">
            {systems.map((system, index) => (
              <section
                key={system.id}
                id={system.id}
                className="scroll-mt-24"
                data-testid={`section-${system.id}`}
              >
                <div
                  className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-start ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center mb-4">
                      <div className="text-center p-8">
                        <system.icon className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                        <p className="text-sm text-muted-foreground">
                          Technical Diagram
                        </p>
                        <p className="text-xs text-muted-foreground/70">
                          {system.title}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{system.specs.capacity}</Badge>
                      <Badge variant="secondary">
                        {system.specs.mechanism}
                      </Badge>
                      <Badge variant="secondary">{system.specs.power}</Badge>
                    </div>
                  </div>

                  <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 bg-primary/10 rounded-md flex items-center justify-center">
                        <system.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-foreground">
                          {system.title}
                        </h2>
                        <p className="text-primary text-sm font-medium">
                          {system.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {system.description}
                    </p>

                    <div className="mb-6">
                      <h3 className="font-semibold text-foreground mb-3">
                        Key Benefits
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {system.benefits.map((benefit, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h3 className="font-semibold text-foreground mb-3">
                        Typical Use Cases
                      </h3>
                      <ul className="space-y-1">
                        {system.useCases.map((useCase, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href="/contact">
                      <Button
                        className="gap-2"
                        data-testid={`button-quote-${system.id}`}
                      >
                        Get Quote for {system.title.split(" ")[0]}
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {index < systems.length - 1 && (
                  <div className="border-t border-border mt-16 lg:mt-24" />
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
