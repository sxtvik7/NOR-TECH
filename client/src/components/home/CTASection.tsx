import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-16 lg:py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4" data-testid="text-cta-title">
          Ready to Optimize Your Parking Space?
        </h2>
        <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
          Get a customized parking solution designed for your project requirements. 
          Our team will assess your site and provide a detailed proposal.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2 bg-primary-foreground text-primary"
              data-testid="button-cta-quote"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <a href="tel:+919892201911">
            <Button 
              size="lg" 
              variant="outline" 
              className="gap-2 border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10"
              data-testid="button-cta-call"
            >
              <Phone className="w-4 h-4" />
              +91 9892 201 911
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
