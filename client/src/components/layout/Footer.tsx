import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Parking Solutions", href: "/solutions" },
  { label: "Why NOR-TECH", href: "/why-nortech" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const solutions = [
  { label: "Stacker Parking", href: "/solutions#stacker" },
  { label: "Cantilever Parking", href: "/solutions#cantilever" },
  { label: "3 Level Parking", href: "/solutions#three-level" },
  { label: "Puzzle Parking", href: "/solutions#puzzle" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                {/* <span className="text-primary-foreground font-bold text-lg">N</span> */}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">NOR-TECH</span>
                <span className="text-xs opacity-70 leading-tight">Car Parking Systems</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed mb-4">
              Manufacturing Hydraulic & Electro-Mechanical Car Parking Systems since 2015. 
              Trusted by builders and developers across Mumbai.
            </p>
            <p className="text-xs opacity-60">
              Established 2015 | Mumbai, India
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">Solutions</h3>
            <ul className="space-y-2">
              {solutions.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 opacity-70 shrink-0" />
                <div className="text-sm opacity-80">
                  <p className="font-medium">Registered Office</p>
                  <p>Jogeshwari (West), Mumbai, India</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 opacity-70 shrink-0" />
                <div className="text-sm opacity-80">
                  <p className="font-medium">Branch Office</p>
                  <p>CBD Belapur, Navi Mumbai, India</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 opacity-70 shrink-0" />
                <div className="text-sm opacity-80">
                  <a href="tel:+919892201911" className="hover:opacity-100">+91 9892 201 911</a>
                  <br />
                  <a href="tel:+919769014911" className="hover:opacity-100">+91 9769 014 911</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 opacity-70 shrink-0" />
                <a href="mailto:nortechcps@gmail.com" className="text-sm opacity-80 hover:opacity-100">
                  nortechcps@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm opacity-60">
            <p>&copy; {new Date().getFullYear()} NOR-TECH Car Parking Systems. All rights reserved.</p>
            <p>Registered Office: Jogeshwari (West), Mumbai, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
