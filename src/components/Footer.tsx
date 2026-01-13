import React from "react";
import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-30" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="flex items-center justify-center bg-transparent">
                <img src="/images/logos/racematic/racematiclogo.jpg" alt="Racematic Solutions Logo" className="w-12 h-12 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-blue-600 font-bold text-xl tracking-tight leading-none font-heading">RACEMATIC</span>
                <span className="text-[10px] text-blue-500 uppercase tracking-[0.2em] font-medium font-body">Solutions</span>
              </div>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs font-body">
              Multidisciplinary engineering firm delivering excellence across Pharma, Chemical, Petrochemical, and Energy sectors worldwide.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Twitter, Facebook, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-heading">Quick Links</h3>
            <ul className="space-y-4">
              {["About Company", "Our Services", "Industries", "Contact Us", "Careers"].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase().replace(" ", "-")}`} className="text-primary-foreground/70 hover:text-white transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-heading">Expertise</h3>
            <ul className="space-y-4 text-primary-foreground/70 text-sm">
              <li>Forward Engineering</li>
              <li>Reverse Engineering</li>
              <li>Process Safety Studies</li>
              <li>Automation (DCS/PLC)</li>
              <li>NDT & Inspection</li>
            </ul>
          </div>

            {/* Contact Details */}
            <div>
              <h3 className="text-lg font-bold mb-6 font-heading">Headquarters</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                  <MapPin className="w-5 h-5 text-accent shrink-0" />
                  <span>Visakhapatnam, Andhra Pradesh, India</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                  <Phone className="w-5 h-5 text-accent shrink-0" />
                  <span>+91-7702302670</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                  <Mail className="w-5 h-5 text-accent shrink-0" />
                  <span>info@racematicsolutions.com</span>
                </li>
              </ul>
            </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:row-reverse md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/50 text-center md:text-left">
            &copy; {currentYear} Racematic Solutions Pvt. Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-primary-foreground/50">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
