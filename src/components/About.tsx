"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const highlights = [
    "Multidisciplinary Engineering Expertise",
    "Adherence to Global Standards",
    "Innovation-Driven Solutions",
    "Safety & Efficiency Focused",
  ];

  return (
    <section id="about" className="section-padding gradient-bg">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2070"
                alt="Engineering Team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>

          </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <span className="text-accent font-bold uppercase tracking-[0.2em] text-xs">Innovation & Excellence</span>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight font-heading">
                  About <span className="text-primary">Us</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed font-body">
                  Racematic Solutions Pvt Ltd is a multidisciplinary engineering company delivering comprehensive solutions to the Pharma, Chemical, Petrochemical, Marine, Shipbuilding, and Oil & Gas sectors.
                </p>
                <p className="text-muted-foreground leading-relaxed font-body">
                  With strong technical expertise and industry-specific knowledge, we offer end-to-end support including Forward Engineering (FEED & Detailed Engineering), Reverse Engineering (3D Laser Scanning & 3D Modelling), Project Management, Process Safety Studies, Automation (DCS/PLC), NDT, Calibration, and Energy Optimization Services.
                </p>
                <p className="text-muted-foreground leading-relaxed font-body">
                  Our team ensures compliance with global standards, high-quality deliverables, and reliable project execution tailored to the unique requirements of each industry. We focus on safety, innovation, and efficiency to help clients achieve seamless operations and long-term plant performance.
                </p>
              </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium font-body">
                  <CheckCircle2 className="text-accent w-5 h-5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="p-6 bg-gradient-to-r from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl">
              <p className="italic text-foreground/80 leading-relaxed font-body">
                &ldquo;Our mission is to bridge the gap between complex engineering challenges and innovative, scalable solutions that set new benchmarks in industrial efficiency.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">RS</div>
                <div>
                  <div className="text-sm font-bold text-foreground underline font-body">Managing Director</div>
                  <div className="text-xs text-muted-foreground font-body">Racematic Solutions Pvt. Ltd.</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
