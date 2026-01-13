"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const logos = [
  { name: "RELIANCE", image: "/images/logos/reliance.png" },
  { name: "JINDAL STEEL & POWER", image: "/images/logos/jindal-steel-power.png" },
  { name: "Coromandel", image: "/images/logos/coromandel.png" },
  { name: "QatarEnergy", image: "/images/logos/qatar-energy.png" },
  { name: "Marathon Oil", image: "/images/logos/marathon-oil.png" },
  { name: "PremierOil", image: "/images/logos/premier-oil.png" },
  { name: "EcoOils", image: "/images/logos/ecooils.png" },
  { name: "Drydocks World", image: "/images/logos/drydocks-world.png" },
  { name: "DULSCO", image: "/images/logos/dulSCO.png" },
  { name: "IFLUIDS", image: "/images/logos/ifluids.png" },
  { name: "CCC", image: "/images/logos/ccc.png" },
  { name: "AHI", image: "/images/logos/ahi.png" }
];

export function Clients() {
  // Duplicate the logos array to create a continuous effect
  const duplicatedLogos = [...logos, ...logos, ...logos]; // Triple to ensure seamless flow

  return (
    <section className="section-padding gradient-bg">
      <div className="section-container">
        <div className="text-center mb-12">
          <span className="section-badge">Global Track Record</span>
          <h2 className="section-header">
            Our <span className="text-accent">Trusted</span> Partners
          </h2>
          <p className="section-paragraph max-w-lg mx-auto">Proven expertise across India, Middle East & Africa</p>
        </div>

        <div className="overflow-hidden py-8 relative">
          {/* Top row - moving left */}
          <div className="relative h-24 mb-8">
            <motion.div
              className="flex"
              animate={{ x: ["100%", "-100%"] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {duplicatedLogos.map((logo, i) => (
                <div 
                  key={`top-${i}`} 
                  className="flex items-center justify-center px-6 flex-shrink-0"
                >
                  <div className="w-40 h-16 flex items-center justify-center">
                    <Image
                      src={logo.image}
                      alt={logo.name}
                      width={160}
                      height={64}
                      className="object-contain max-h-full max-w-full brightness-110 contrast-105 transition-all duration-500 filter hover:brightness-125"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom row - moving right (opposite direction) */}
          <div className="relative h-24">
            <motion.div
              className="flex"
              animate={{ x: ["-100%", "100%"] }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
                delay: 2 // Stagger the animation
              }}
            >
              {[...duplicatedLogos].reverse().map((logo, i) => (
                <div 
                  key={`bottom-${i}`} 
                  className="flex items-center justify-center px-6 flex-shrink-0"
                >
                  <div className="w-40 h-16 flex items-center justify-center">
                    <Image
                      src={logo.image}
                      alt={logo.name}
                      width={160}
                      height={64}
                      className="object-contain max-h-full max-w-full brightness-110 contrast-105 transition-all duration-500 filter hover:brightness-125"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}