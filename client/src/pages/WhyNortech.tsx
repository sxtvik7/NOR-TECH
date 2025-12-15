import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Factory,
  Award,
  ShieldCheck,
  Wrench,
  Ruler,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Seo from "@/seo/Seo";

const advantages = [
  {
    icon: Factory,
    title: "In-House Manufacturing",
    description:
      "Our dedicated production facility in Mumbai gives us complete control over quality at every stage of manufacturing. No outsourcing means consistent standards and faster delivery.",
    points: [
      "Complete fabrication under one roof",
      "Rigorous quality checks at each stage",
      "Direct control over materials and processes",
      "Faster turnaround times",
    ],
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description:
      "With 100+ successful installations across Mumbai, we have the experience to handle projects of all scales – from individual buildings to large commercial complexes.",
    points: [
      "100+ completed projects since 2015",
      "Residential and commercial experience",
      "Long-term client relationships",
      "Repeat customers and referrals",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Safety-First Design",
    description:
      "Every NOR-TECH system comes with multiple safety features as standard, not optional extras. Your users' safety is built into the design from the ground up.",
    points: [
      "Multiple mechanical safety locks",
      "Electrical limit switches",
      "Emergency stop mechanisms",
      "Anti-fall devices and sensors",
    ],
  },
  {
    icon: Wrench,
    title: "Low Maintenance Systems",
    description:
      "Robust engineering and quality components mean our systems require minimal upkeep. This translates to lower lifetime costs and less downtime for your parking facility.",
    points: [
      "Durable hydraulic components",
      "Quality electrical systems",
      "Easy-access service points",
      "Comprehensive user manuals",
    ],
  },
  {
    icon: Ruler,
    title: "Custom Sizing",
    description:
      "No two sites are identical. We design and manufacture systems tailored to your specific space constraints, vehicle requirements, and operational needs.",
    points: [
      "Site-specific platform dimensions",
      "Height adjustments for vehicle types",
      "Flexible configuration options",
      "Integration with building design",
    ],
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description:
      "We understand construction timelines. Our in-house manufacturing capability allows us to meet committed delivery schedules and coordinate with your project milestones.",
    points: [
      "Realistic timeline commitments",
      "Dedicated installation teams",
      "Coordination with site contractors",
      "Post-installation support",
    ],
  },
];

const stats = [
  { value: "2015", label: "Established" },
  { value: "100+", label: "Projects Completed" },
  { value: "Mumbai", label: "Manufacturing Base" },
  { value: "24/7", label: "Support Available" },
];

export default function WhyNortech() {
  return (
    <>
      <main className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h1
              className="text-4xl lg:text-5xl font-bold text-foreground mb-6"
              data-testid="text-why-title"
            >
              Why Choose NOR-TECH
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When you partner with NOR-TECH, you get more than just a parking
              system. You get a commitment to quality, safety, and long-term
              reliability.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-primary p-6 rounded-lg text-center"
                data-testid={`stat-${index}`}
              >
                <p className="text-3xl font-bold text-primary-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-primary-foreground/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            {advantages.map((advantage, index) => (
              <Card key={index} data-testid={`card-advantage-${index}`}>
                <CardContent className="p-6 lg:p-8">
                  <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center shrink-0">
                          <advantage.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h2 className="text-xl font-semibold text-foreground mb-2">
                            {advantage.title}
                          </h2>
                          <p className="text-muted-foreground leading-relaxed">
                            {advantage.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <ul className="space-y-2">
                        {advantage.points.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm"
                          >
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 bg-muted/50 rounded-lg p-8 lg:p-12 text-center">
            <h2
              className="text-2xl font-semibold text-foreground mb-4"
              data-testid="text-cta-title"
            >
              Experience the NOR-TECH Difference
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Let us show you how our parking solutions can add value to your
              project. Request a consultation today.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="gap-2"
                  data-testid="button-why-contact"
                >
                  Request Consultation
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  variant="outline"
                  size="lg"
                  data-testid="button-why-projects"
                >
                  View Our Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
