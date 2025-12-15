import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Shield, Clock } from "lucide-react";

const trustIndicators = [
  { icon: Clock, label: "Est. 2015" },
  { icon: Building2, label: "100+ Projects" },
  { icon: Shield, label: "Mumbai-based Manufacturing" },
];

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-foreground via-foreground to-foreground/95 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-background leading-tight mb-6" data-testid="text-hero-title">
            Smart Parking Solutions for Modern Infrastructure
          </h1>
          <p className="text-lg sm:text-xl text-background/80 mb-8 leading-relaxed max-w-2xl" data-testid="text-hero-subtitle">
            Automated, Hydraulic & Multilevel Car Parking Systems engineered for builders, 
            developers, and commercial properties across Mumbai.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <Link href="/contact">
              <Button size="lg" className="gap-2" data-testid="button-hero-quote">
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/solutions">
              <Button 
                variant="outline" 
                size="lg" 
                className="bg-background/10 text-background border-background/30 backdrop-blur-sm"
                data-testid="button-hero-solutions"
              >
                View Parking Solutions
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 lg:gap-8">
            {trustIndicators.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-background/80">
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 w-1/3 h-full opacity-10 hidden lg:block">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <rect x="50" y="100" width="100" height="200" fill="currentColor" className="text-background" />
          <rect x="170" y="50" width="100" height="250" fill="currentColor" className="text-background" />
          <rect x="290" y="150" width="80" height="150" fill="currentColor" className="text-background" />
        </svg>
      </div>
    </section>
  );
}
