"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Code2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            <span className="text-foreground">About </span>
            <span className="bg-gradient-to-r from-brand via-blue-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-brand rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Main Story Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 space-y-6 text-neutral-400 leading-relaxed text-lg"
          >
            <p>
              I&apos;m currently pursuing a B.S. in Computer Science at the University of Science and Technology of Southern Philippines (USTP). My background in technology has shaped my interest in building practical solutions that help businesses operatemore efficiently.
            </p>

            <p>
              I started my professional journey in AI data annotation,
              working with 3D LiDAR datasets for autonomous driving.
              This experience gave me an understanding of how AI systems
              rely on structured, accurate data to perform effectively.
            </p>

            <p>
              Today, I focus on CRM implementation and AI-powered business
              automation. I build CRM systems, conversion-focused funnels,
              and intelligent workflows that help businesses capture and
              manage leads, streamline operations, and reduce repetitive
              tasks. I work with platforms like GoHighLevel, n8n, Zapier,
              and Make, while drawing on my full-stack development
              background when custom applications or integrations are needed.
            </p>
          </motion.div>


          {/* Quick Facts Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6"
          >
            <h3 className="text-xl font-semibold text-neutral-400  border-b border-white/10 pb-4">
              Quick Facts
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-brand shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-neutral-400 ">Location</p>
                  <p className="text-sm text-neutral-400 ">Cagayan de Oro City, PH</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <GraduationCap className="text-brand shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-neutral-400 ">Education</p>
                  <p className="text-sm text-neutral-400 ">USTP (B.S. Computer Science)</p>
                  <p className="text-xs text-neutral-400 ">2023 – Present</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Briefcase className="text-brand shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-neutral-400 ">Experience</p>
                  <p className="text-sm text-neutral-400 ">1+ Year (Data Annotation)</p>
                  <p className="text-sm text-neutral-400 ">June – Aug 2026 (Startup Incubation Program - Intern)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Code2 className="text-brand shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-neutral-400 ">Focus</p>
                  <p className="text-sm text-neutral-400 ">Automation, CRM & Full-Stack Dev</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}