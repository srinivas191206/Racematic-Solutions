"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const industries = [
  {
    name: "Oil & Gas",
    image: "/images/industries/oil-gas.jpg",
    description: "Upstream and downstream engineering for the energy sector."
  },
  {
    name: "Refining",
    image: "/images/industries/refining.jpg",
    description: "Optimized processing for high-quality fuels and chemical feedstocks."
  },
  {
    name: "Petrochemical",
    image: "/images/industries/petrochemical.jpg",
    description: "Specialized solutions for petrochemical refineries and storage."
  },
  {
    name: "Chemical",
    image: "/images/industries/chemical.jpg",
    description: "Advanced engineering for complex chemical processing plants."
  },
  {
    name: "Pharma",
    image: "/images/industries/pharma.jpg",
    description: "Precision systems for pharmaceutical manufacturing and cleanrooms."
  },
  {
    name: "Food Processing",
    image: "/images/industries/food-processing.jpg",
    description: "Engineering solutions for safe and efficient food production lines."
  },
  {
    name: "Utilities",
    image: "/images/industries/utilities.jpg",
    description: "Reliable infrastructure for power, water, and essential public services."
  },
  {
    name: "Manufacturing",
    image: "/images/industries/manufacturing.jpg",
    description: "Streamlined engineering for industrial-scale manufacturing facilities."
  },
  {
    name: "Marine & Shipbuilding",
    image: "/images/industries/marine-shipbuilding.jpg",
    description: "End-to-end design and engineering for maritime vessels and offshore structures."
  }
];

export function Industries() {
  return (
    <section id="industries" className="section-padding gradient-bg">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-accent font-bold uppercase tracking-[0.2em] text-xs">Sectors We Serve</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 font-heading">Global Reach, Industrial Expertise</h2>
            <p className="text-primary-foreground/70 mt-4 text-lg font-body">
              Our multidisciplinary approach allows us to deliver specialized engineering services across a wide spectrum of high-stakes industries.
            </p>
          </div>
          <div className="h-1 w-24 bg-accent hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, i) => (
            <motion.div
              key={i}
              whileHover="hover"
              className="relative aspect-square group cursor-pointer overflow-hidden border border-white/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <Image
                src={industry.image}
                alt={industry.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                <motion.div
                  variants={{
                    hover: { y: -10 }
                  }}
                  className="space-y-2 mb-4"
                >
                  <h3 className="text-xl font-bold text-white font-heading">{industry.name}</h3>
                  <p className="text-sm text-white/80 font-body">
                    {industry.description}
                  </p>
                </motion.div>
                
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                   <span className="text-white font-bold text-sm">→</span>
                </div>
              </div>

              {/* Index Number */}
              <div className="absolute top-4 right-4 text-xl font-black text-white/70 select-none font-sans">
                {String(i + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
