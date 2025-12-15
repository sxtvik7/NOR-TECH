import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import Seo from "@/seo/Seo";

const projectCategories = [
  {
    id: 1,
    type: "Residential Buildings",
    description: "Stacker and cantilever systems for apartment complexes",
    count: "40+",
  },
  {
    id: 2,
    type: "Commercial Complexes",
    description: "Puzzle and multilevel systems for offices and malls",
    count: "25+",
  },
  {
    id: 3,
    type: "Housing Societies",
    description: "3-level systems for cooperative housing",
    count: "20+",
  },
  {
    id: 4,
    type: "Mixed-Use Developments",
    description: "Customized solutions for integrated projects",
    count: "15+",
  },
];

export default function Projects() {
  return (
    <>
      <main className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-md flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1
                  className="text-4xl lg:text-5xl font-bold text-foreground"
                  data-testid="text-projects-title"
                >
                  Our Projects
                </h1>
              </div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              With over 100 successful installations across Mumbai and the MMR
              region, we have proven experience in delivering parking solutions
              for diverse project types.
            </p>
          </div>

          <div className="bg-primary/5 border border-primary/10 rounded-lg p-6 lg:p-8 mb-12">
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-4xl font-bold text-primary mb-1">100+</p>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-1">Mumbai</p>
                <p className="text-muted-foreground">Primary Service Area</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-1">2015</p>
                <p className="text-muted-foreground">Operations Since</p>
              </div>
            </div>
          </div>

          <h2
            className="text-2xl font-semibold text-foreground mb-6"
            data-testid="text-featured-title"
          >
            Project Categories
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {projectCategories.map((category) => (
              <Card
                key={category.id}
                data-testid={`card-category-${category.id}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 className="w-5 h-5 text-primary shrink-0" />
                        <h3 className="font-semibold text-foreground">
                          {category.type}
                        </h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="text-lg font-bold shrink-0"
                    >
                      {category.count}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-muted/30 rounded-lg p-6 mb-12">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-foreground mb-1">
                  Service Area
                </h3>
                <p className="text-sm text-muted-foreground">
                  Our projects are primarily located across the Mumbai
                  Metropolitan Region including Mumbai City, Mumbai Suburbs,
                  Navi Mumbai, Thane, and surrounding areas. Contact us for
                  project references relevant to your location.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-8 lg:p-12 text-center">
            <h2
              className="text-2xl font-semibold text-foreground mb-4"
              data-testid="text-cta-title"
            >
              Add Your Project to Our Portfolio
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Join our growing list of satisfied clients. Let us design a
              parking solution that fits your project requirements.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="gap-2"
                data-testid="button-projects-contact"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
