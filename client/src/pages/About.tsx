import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Factory, Target, Users, ArrowRight } from "lucide-react";

const highlights = [
  {
    icon: Factory,
    title: "In-House Manufacturing",
    description: "Complete production facility in Mumbai ensuring quality control at every stage.",
  },
  {
    icon: Target,
    title: "Focused Expertise",
    description: "Dedicated exclusively to car parking systems, not a side business.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description: "Engineers and technicians with deep domain knowledge in hydraulic systems.",
  },
];

export default function About() {
  return (
    <main className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-about-title">
            About NOR-TECH
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6" data-testid="text-about-intro">
            Founded in 2015, NOR-TECH has established itself as a trusted name in car parking 
            solutions across Mumbai. We specialize in manufacturing Hydraulic and Electro-Mechanical 
            Car Parking Systems designed for the unique challenges of urban infrastructure.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Headquartered in Mumbai with a dedicated manufacturing facility, we serve builders, 
            real-estate developers, architects, commercial property owners, and housing societies 
            with reliable, space-efficient parking solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="text-mission-title">
              Our Mission
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              To solve urban parking challenges by maximizing available space through innovative 
              engineering. We believe every project deserves a parking solution that is safe, 
              reliable, and tailored to its specific requirements.
            </p>
            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-md">
              <p className="text-foreground font-medium italic">
                "We don't just manufacture parking systems – we engineer solutions 
                that transform constrained spaces into efficient parking infrastructure."
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="text-approach-title">
              Our Approach
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-primary-foreground text-sm font-medium">1</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Site Assessment</p>
                  <p className="text-sm text-muted-foreground">Understanding your specific space constraints and requirements</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-primary-foreground text-sm font-medium">2</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Custom Design</p>
                  <p className="text-sm text-muted-foreground">Engineering a solution tailored to your project needs</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-primary-foreground text-sm font-medium">3</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Quality Manufacturing</p>
                  <p className="text-sm text-muted-foreground">Precision fabrication at our in-house facility</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-primary-foreground text-sm font-medium">4</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Professional Installation</p>
                  <p className="text-sm text-muted-foreground">Expert installation with comprehensive safety testing</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          {highlights.map((item, index) => (
            <Card key={index} data-testid={`card-highlight-${index}`}>
              <CardContent className="p-6">
                <div className="w-11 h-11 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-muted/50 rounded-lg p-8 lg:p-12 text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="text-cta-title">
            Ready to Discuss Your Project?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Our team is ready to assess your requirements and propose the most suitable 
            parking solution for your project.
          </p>
          <Link href="/contact">
            <Button size="lg" className="gap-2" data-testid="button-about-contact">
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
