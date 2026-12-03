"use client";

import { motion } from "framer-motion";
import { MonitorSmartphone, Workflow, BrainCircuit } from "lucide-react";

const services = [
  {
    title: "CRM Implementation & Automation",
    description:
      "Building and configuring CRM systems that help businesses organize leads, manage customer relationships, track opportunities, and automate follow-ups throughout the customer journey.",
    tools: "GoHighLevel · Pipelines · Funnels · Calendars · Forms",
    icon: <Workflow className="text-cyan-400" size={32} />,
  },
  {
    title: "AI & Business Automation",
    description:
      "Designing intelligent workflows that connect business applications, automate repetitive tasks, and use AI to handle processes such as lead classification, data processing, and customer communication.",
    tools: "n8n · Make · Zapier · Gemini · OpenAI · Claude",
    icon: <BrainCircuit className="text-blue-400" size={32} />,
  },
  {
    title: "Full-Stack Development",
    description:
      "Developing responsive web applications and custom integrations that extend business capabilities, connect different systems, and solve specific operational needs.",
    tools: "React · Next.js · TypeScript · Node.js · Python · Supabase",
    icon: <MonitorSmartphone className="text-cyan-400" size={32} />,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            <span className="text-foreground">My </span>
            <span className="bg-gradient-to-r from-brand via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>

          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            I help businesses streamline operations, capture more leads, and work smarter through CRM implementation, intelligent automation, and custom software solutions.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="
                group relative p-8 rounded-3xl
                bg-white/[0.02]
                border border-white/5
                hover:bg-white/[0.06]
                hover:border-white/10
                transition-all duration-300
                hover:-translate-y-1
                hover:scale-[1.02]
                cursor-default
                shadow-lg hover:shadow-xl
                overflow-hidden
              "
            >
              {/* Subtle Hover Glow */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-br from-brand/10 to-transparent
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity duration-500
                "
              />

              {/* Card Content */}
              <div className="relative z-10">

                {/* Icon */}
                <div
                  className="
                    w-14 h-14
                    rounded-2xl
                    bg-white/5
                    border border-white/10
                    flex items-center justify-center
                    mb-6
                    transition-all duration-300
                    group-hover:scale-110
                    group-hover:bg-white/10
                  "
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3
                  className="
                    text-xl font-bold
                    text-foreground
                    mb-3
                    transition-colors duration-300
                    group-hover:text-white
                  "
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-400 leading-relaxed">
                  {service.description}
                </p>

                {/* Tools */}
                <div className="mt-6 pt-5 border-t border-white/5">
                  <p className="text-xs text-neutral-500 uppercase tracking-wider mb-2">
                    Tools & Technologies
                  </p>

                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {service.tools}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}