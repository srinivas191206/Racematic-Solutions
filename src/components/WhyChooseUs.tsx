"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { Award as AwardIcon, ShieldCheck, CheckSquare, BarChart3, HardHat as SafetyIcon } from "lucide-react";

const reasons = [
  {
    title: "Industry-Specific Solutions",
    description: "Tailored engineering approaches that address the unique challenges of your specific industrial sector.",
    icon: AwardIcon
  },
  {
    title: "Global Standards Compliance",
    description: "Rigorous adherence to international codes and standards including ASME, API, and ISO requirements.",
    icon: ShieldCheck
  },
  {
    title: "High-Quality Deliverables",
    description: "Precision-engineered documentation, models, and systems that exceed client expectations.",
    icon: CheckSquare
  },
  {
    title: "Safety-First Approach",
    description: "Prioritizing the safety of personnel and assets through meticulous design and risk management.",
    icon: SafetyIcon
  },
  {
    title: "Long-Term Performance",
    description: "Engineering solutions designed for durability, reliability, and sustained operational efficiency.",
    icon: BarChart3
  }
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding gradient-bg">
      <div className="section-container">
        <SectionHeader 
          badge="Our Value Proposition"
          title="Why Partner with Racematic"
          subtitle="We combine technical excellence with industry foresight to provide solutions that empower your business."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-20">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-start space-y-4 group p-6 rounded-2xl transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-transparent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
                <reason.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-foreground font-heading">{reason.title}</h3>
              <p className="text-muted-foreground leading-relaxed font-body">
                {reason.description}
              </p>
            </motion.div>
          ))}

          {/* Call to Action Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-1 bg-accent p-8 rounded-3xl text-white flex flex-col justify-between items-start space-y-6 shadow-2xl shadow-accent/20"
          >
            <div>
              <h3 className="text-2xl font-bold mb-2 font-heading">Ready to optimize your plant?</h3>
              <p className="text-white/80 font-body">Connect with our engineering experts today for a consultation tailored to your needs.</p>
            </div>
            <button className="px-6 py-3 bg-white text-accent font-bold rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-2 font-body btn-primary">
              Speak to an Expert <span>→</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
