"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="section-padding gradient-bg">
      <div className="section-container">
        <SectionHeader 
          badge="Get in Touch"
          title="Inquire for Partnership"
          subtitle="Our engineering consultants are ready to discuss your next project across any industrial sector."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground font-heading">Global Contact Information</h3>
              <p className="text-muted-foreground leading-relaxed max-w-md font-body">
                Reach out to our headquarters for any engineering inquiries, project management consulting, or service requests.
              </p>
            </div>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-primary shrink-0 shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground font-heading">Registered Office</h4>
                    <p className="text-muted-foreground mt-1 text-sm">GF-1, Pagolu Residency, Opp: YSR Cricket Stadium, Pothina Mallayya Palem, Visakhapatnam, AP - INDIA</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-primary shrink-0 shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground font-heading">Branch Office</h4>
                    <p className="text-muted-foreground mt-1 text-sm">Rajula Tallavalasa, Bhimunipatnam, Visakhapatnam, Andhra Pradesh - INDIA</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-primary shrink-0 shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground font-heading">Contact Numbers</h4>
                    <p className="text-muted-foreground mt-1 text-sm">+91-7702302670, +91-7829990111, +91-8500568215</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-primary shrink-0 shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground font-heading">Email Address</h4>
                    <p className="text-muted-foreground mt-1 text-sm">info@racematicsolutions.com</p>
                  </div>
                </div>
              </div>

            {/* Office Image or Map Placeholder */}
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
                alt="Office Space" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="px-6 py-3 bg-white/90 backdrop-blur-md rounded-full text-primary font-bold shadow-lg">Our Global HQ</div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 card-elevated"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/70 ml-1 font-body">Full Name</label>
                  <Input placeholder="John Doe" className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus:ring-accent" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/70 ml-1 font-body">Work Email</label>
                  <Input type="email" placeholder="john@company.com" className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/70 ml-1 font-body">Industry</label>
                  <Input placeholder="e.g. Pharma, Oil & Gas" className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/70 ml-1 font-body">Service Required</label>
                  <Input placeholder="e.g. Reverse Engineering" className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/70 ml-1 font-body">Message</label>
                <Textarea 
                  placeholder="How can we help your project succeed?" 
                  className="min-h-[150px] bg-slate-50 border-slate-200 rounded-xl px-4 py-3"
                />
              </div>

              <Button size="lg" className="w-full h-14 rounded-xl text-lg font-bold group bg-accent hover:bg-accent/90 shadow-lg shadow-accent/20 font-body btn-primary">
                Send Inquiry
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-4 font-body">
                By submitting this form, you agree to our privacy policy and terms of service.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
