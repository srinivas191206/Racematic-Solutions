"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { 
  Compass, 
  RotateCcw, 
  Settings, 
  ShieldCheck, 
  Cpu, 
  Search, 
  Activity, 
  Zap,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Square
} from "lucide-react";
import Image from "next/image";

const serviceCategories = [
  {
    id: "forward",
    title: "Forward Engineering & 3D Modeling",
    icon: Compass,
    image: "https://images.unsplash.com/photo-1531834684714-934c264c7491?auto=format&fit=crop&q=80&w=1000",
    description: "Forward Engineering is the systematic process of designing, planning, and developing a project from concept to execution using engineering principles, simulations, and industry standards.",
    details: [
      "Process Engineering",
      "Mechanical & Piping Engineering",
      "Civil & Structural Engineering",
      "Electrical Engineering",
      "Instrumentation & Control Engineering",
      "PDMS / SP3D / AutoCAD Plant 3D / TEKLA",
      "As-Built Model Development",
      "Clash Detection & Interference Management"
    ]
  },
  {
    id: "reverse",
    title: "Reverse Engineering & 3D Modeling",
    icon: RotateCcw,
    image: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=1000",
    description: "Reverse Engineering is the process of capturing, analysing, and reconstructing existing physical assets, equipment, or facilities into accurate digital engineering deliverables.",
    details: [
      "3D Laser Scanning",
      "Point Cloud Processing",
      "As-Built 3D Modeling",
      "Equipment & Component Reverse Engineering",
      "Drawing & Documentation Recreation",
      "BIM / Digital Twin Development",
      "Structural & Integrity Assessment",
      "Clash & Interference Detection",
      "Deviation & Comparison Reports",
      "Shipbuilding & Marine Reverse Engineering",
      "Industrial Equipment Benchmarking"
    ]
  },
  {
    id: "pmc",
    title: "Project Management Consultancy (PMC)",
    icon: Settings,
    image: "https://images.unsplash.com/photo-1507206130118-b5907f817163?auto=format&fit=crop&q=80&w=1000",
    description: "Ensuring complete project governance, technical assurance, and seamless coordination across all phases of a project lifecycle.",
    details: [
      "Engineering Management",
      "Procurement Management",
      "Project Execution & Construction Supervision",
      "Pre-Commissioning & Commissioning Management",
      "Plant Handover & Close-Out Documentation"
    ]
  },
  {
    id: "automation",
    title: "Plant Automation (DCS / PLC)",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000",
    description: "Advanced Distributed Control Systems (DCS) and Programmable Logic Controllers (PLC) for safe, reliable, and optimized plant operations.",
    details: [
      "System Design & Architecture",
      "Logic Development & Programming",
      "Control Panel Engineering",
      "Installation & Commissioning",
      "Lifecycle Support & Upgrades"
    ]
  },
  {
    id: "safety",
    title: "Process Safety & engineering Studies",
    icon: ShieldCheck,
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000",
    description: "Comprehensive range of process safety and engineering studies to ensure safe, optimized, and energy-efficient plant operations.",
    details: [
      "HAZOP (Hazard & Operability Study)",
      "HAZID (Hazard Identification Study)",
      "Hydraulic Analysis & Nozzle Sizing",
      "Process Simulation & Analysis",
      "Energy Audits",
      "Risk Identification & Mitigation"
    ]
  },
  {
    id: "ndt",
    title: "NDT Services",
    icon: Search,
    image: "https://images.unsplash.com/photo-1534398079244-67c8ad98f3c7?auto=format&fit=crop&q=80&w=1000",
    description: "Non-Destructive Testing (NDT) services ensuring structural integrity, reliability, and safety of components without damage.",
    details: [
      "Ultrasonic Testing (UT)",
      "Radiographic Testing (RT)",
      "Magnetic Particle Testing (MPI / MPT)",
      "Dye Penetrant Testing (DPT / LPT)",
      "Visual Testing (VT)",
      "Leak Testing",
      "Hardness Testing",
      "Borescope / Videoscope Inspection"
    ]
  },
  {
    id: "calibration",
    title: "Calibration Services",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1503694978374-8a2fa686963a?auto=format&fit=crop&q=80&w=1000",
    description: "Specialized Calibration Services tailored for demanding and safety-critical environments like Oil & Gas.",
    details: [
      "Pressure Instruments",
      "Temperature Instruments",
      "Flow Measurement Instruments",
      "Level Instruments",
      "Gas & Safety Instruments",
      "Electrical & Control Instruments"
    ]
  },
  {
    id: "energy",
    title: "Energy Optimization",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1466611653911-95282ee3656b?auto=format&fit=crop&q=80&w=1000",
    description: "Identifying and implementing energy-saving measures to reduce operating costs and carbon footprint.",
    details: [
      "Energy Audits",
      "Process Optimization",
      "Utility System Analysis",
      "Waste Heat Recovery",
      "Renewable Integration"
    ]
  }
];

export function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Auto-play functionality - disabled since we removed the UI controls
  useEffect(() => {
    let interval: NodeJS.Timeout;
    interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === serviceCategories.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Change slide every 3 seconds as per requirements
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(
      currentIndex === 0 ? serviceCategories.length - 1 : currentIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex(
      currentIndex === serviceCategories.length - 1 ? 0 : currentIndex + 1
    );
  };

  const currentService = serviceCategories[currentIndex];
  const CatIcon = currentService.icon;

  return (
    <section id="services" className="section-padding gradient-bg">
      <div className="section-container relative z-10">
        <SectionHeader 
          badge="Excellence in Engineering"
          title="Our Specialized Services"
          subtitle="Comprehensive multidisciplinary engineering solutions tailored for international industrial standards."
        />

        {/* Slideshow Container */}
        <div className="mt-16 relative">
          {/* Slideshow Content */}
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl mb-8 border border-gray-100 bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute inset-0 grid grid-cols-1 lg:grid-cols-2 gap-0 items-center"
              >
                <div className="relative aspect-video rounded-l-3xl overflow-hidden">
                  <Image 
                    src={currentService.image} 
                    alt={currentService.title} 
                    fill 
                    className="object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                </div>

                <div className="space-y-6 p-8 md:p-12 relative z-10 bg-white">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white shadow-lg">
                      <CatIcon size={32} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-800 font-heading">
                      {currentService.title}
                    </h3>
                  </div>
                  
                  <p className="text-base md:text-lg text-gray-600 leading-relaxed font-body max-w-2xl">
                    {currentService.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4">
                    {currentService.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mt-1 flex-shrink-0">
                          <CheckCircle2 className="w-3 h-3 text-accent" />
                        </div>
                        <span className="text-gray-700 font-medium text-sm font-body">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <button
            onClick={goToPrevious}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-primary transition-all z-20 hover:scale-110 hover:shadow-xl"
            aria-label="Previous service"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-primary transition-all z-20 hover:scale-110 hover:shadow-xl"
            aria-label="Next service"
          >
            <ChevronRight size={20} />
          </button>

          {/* Progress Indicator */}
          <div className="absolute top-6 right-6 flex flex-col items-end gap-2">
            <div className="text-gray-500 text-sm font-body">
              {currentIndex + 1} / {serviceCategories.length}
            </div>
            <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-accent to-primary rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3, ease: "linear" }}
                key={currentIndex}
              />
            </div>
          </div>

          {/* Service Navigation Dots */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {serviceCategories.map((cat, index) => {
              const IconComponent = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => goToSlide(index)}
                  className={`p-3 rounded-xl transition-all duration-300 flex flex-col items-center min-w-[80px] ${
                    index === currentIndex 
                      ? "bg-gradient-to-br from-accent to-primary text-white shadow-lg scale-105" 
                      : "bg-white text-gray-600 hover:bg-gray-50 hover:text-primary border border-gray-200"
                  }`}
                  aria-label={cat.title}
                >
                  <IconComponent size={20} className="mb-1" />
                  <span className="text-xs font-medium">{cat.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}