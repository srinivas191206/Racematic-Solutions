"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import Image from "next/image";

const team = [
  {
    name: "VAVILAPALLI SRINIVASA RAO",
    role: "Managing Director",
    description: "28 years of experience in Middle East and West Africa, delivering greenfield and brownfield Oil & Gas upstream projects.",
    image: "/images/team/vavilapalli-srinivasa-rao.jpg"
  },
  {
    name: "RAVI KORIPILLI",
    role: "Director Engineering",
    specialty: "3D Scanning - Reverse Engg Specialist",
    description: "11+ years of international experience across Marine, Oil & Gas, and Civil Construction sectors in global projects.",
    image: "/images/team/ravi-koripilli.jpg"
  },
  {
    name: "PVS PRASADA RAO",
    role: "Head Technical",
    description: "Seasoned professional with 28 years of experience in Operations & Maintenance, Project Management, and Oil & Gas sectors.",
    image: "/images/team/pvs-prasada-rao.jpg"
  },
  {
    name: "RAVI VENKATARAMANA",
    role: "Head Automation",
    description: "Expert in Instrumentation & Control Systems, superannuated from Schneider Electric with a Doctorate in Project Engineering Management.",
    image: "/images/team/ravi-venkataramana.jpg"
  },
  {
    name: "CH. PAVAN KUMAR",
    role: "Head Process",
    description: "More than 15 years' experience in Process and Technical Safety in Oil & Gas Onshore and Offshore facilities globally.",
    image: "/images/team/ch-pavan-kumar.jpg"
  },
  {
    name: "K. SATYA SAIBABA",
    role: "QA/QC Head",
    specialty: "NDT Level 3",
    description: "31 years of work experience as a QA/QC Manager for different projects in Merchant Ships, Naval Ships & Submarines.",
    image: "/images/team/k-satya-saibaba.jpg"
  },
  {
    name: "Y. HANUMANTA RAO",
    role: "Head EPC Projects",
    description: "25+ years of experience in engineering, maintenance, and project execution across LNG/LPG and refineries.",
    image: "/images/team/y-hanumanta-rao.jpg"
  },
  {
    name: "DR. M. PAVAN KUMAR",
    role: "Head Civil Design",
    specialty: "Concrete & Steel",
    description: "Structural Engineer with 17+ years of experience in academia, research, and consultancy. Ph.D. in Structural Engineering.",
    image: "/images/team/dr-m-pavan-kumar.jpg"
  },
  {
    name: "MR. KALYAN",
    role: "Lead Civil",
    specialty: "Concrete & Steel",
    description: "Design Consultant with experience across residential, commercial, and industrial infrastructure projects.",
    image: "/images/team/mr-kalyan.jpg"
  }
];

export function Team() {
  return (
    <section id="team" className="section-padding gradient-bg">
      <div className="section-container">
        <SectionHeader 
          badge="Our Experts"
          title="Technical Leadership"
          subtitle="Guided by industry veterans with decades of global experience in engineering and project management."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-16">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 shadow-xl">
                <Image 
                  src={member.image} 
                  alt={member.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-100"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Overlay with specialty */}
                {member.specialty && (
                  <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/90 backdrop-blur-md rounded-2xl transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest leading-none mb-1 font-body">Specialization</p>
                    <p className="text-xs font-bold text-primary font-body">{member.specialty}</p>
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-colors font-heading">{member.name}</h3>
                <p className="text-accent font-bold text-sm uppercase tracking-wider">{member.role}</p>
                <div className="h-0.5 w-10 bg-accent group-hover:w-full transition-all duration-500" />
                <p className="text-sm text-gray-600 leading-relaxed pt-2 font-body">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
