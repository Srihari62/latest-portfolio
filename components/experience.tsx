"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, MapPin, ExternalLink } from "lucide-react"

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      title: "Software Engineer",
      company: "Zero8.dev",
      location: "Dehradun",
      period: "January 2024 - May 2024",
      description:
        "Built responsive frontend interfaces using Next.js, React, and Tailwind CSS for multi-tenant SaaS platforms.",
      achievements: [
        "Implemented secure user authentication and row-level security policies in Supabase",
        "Integrated rich text editing capabilities via Lexical Editor",
        "Developed RESTful APIs for seamless data management",
        "Streamlined deployment pipeline using Vercel hosting with automated CI/CD workflows",
      ],
      technologies: ["Next.js", "React", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    },
    {
      title: "Software Engineer",
      company: "Godspeed",
      location: "Himachal Pradesh",
      period: "June 2023 - December 2023",
      description:
        "Led CLI tool development for proprietary Godspeed microservices framework, enhancing developer workflow and automation capabilities.",
      achievements: [
        "Architected and documented custom integration plugins for ElasticGraph, MongoDB, and Salesforce APIs",
        "Engineered schema migration utility converting Prisma ORM schemas to ElasticGraph format",
        "Improved cross-platform compatibility and developer experience",
        "Enhanced framework functionality with custom plugins",
      ],
      technologies: ["Node.js", "CLI Development", "ElasticGraph", "MongoDB", "Salesforce API", "Prisma"],
    },
  ]

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-responsive-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6">
            Experience
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-purple-400 transform -translate-x-0.5" />

          {/* Mobile timeline line */}
          <div className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-purple-400" />

          <div className="space-y-8 sm:space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full transform md:-translate-x-2 z-10" />

                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-8 lg:pr-12" : "md:pl-8 lg:pl-12"}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, rotateY: index % 2 === 0 ? 2 : -2 }}
                    className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 sm:p-6 lg:p-8 ml-12 md:ml-0 hover:border-cyan-500/30 transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-2">
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{exp.title}</h3>
                        <h4 className="text-base sm:text-lg text-cyan-400 font-semibold">{exp.company}</h4>
                      </div>
                      <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer flex-shrink-0 self-start" />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4 text-slate-400 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="text-xs sm:text-sm">{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="text-xs sm:text-sm">{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-4 leading-relaxed text-sm sm:text-base">{exp.description}</p>

                    <ul className="space-y-2 mb-6">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-slate-400 text-xs sm:text-sm flex items-start">
                          <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-cyan-400 rounded-full mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0" />
                          <span className="flex-1">{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 sm:px-3 py-1 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
