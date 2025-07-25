"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Code, Database, Globe, Zap } from "lucide-react"
import Particles from "./particles"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "React, Next.js, TypeScript with modern UI frameworks",
    },
    {
      icon: Database,
      title: "Backend Systems",
      description: "Node.js, Express.js, Supabase, PostgreSQL",
    },
    {
      icon: Globe,
      title: "Full Stack Solutions",
      description: "End-to-end application development and deployment",
    },
    {
      icon: Zap,
      title: "Performance Focused",
      description: "Optimized applications with 50% faster load times",
    },
  ]

  return (
    <section id="about" className="section-padding relative">
      <Particles count={30} className="opacity-50" />
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-responsive-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6">
            About Me
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                I'm a passionate Full Stack Developer with over 2 years of experience building scalable SaaS platforms
                and modern web applications. I specialize in the JavaScript ecosystem and have successfully delivered 5+
                production applications.
              </p>
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                My expertise spans from creating responsive frontend interfaces to architecting robust backend systems.
                I've worked with companies like Zero8.dev and Godspeed, where I've implemented secure authentication
                systems, real-time features, and optimized database performance.
              </p>
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                I'm particularly passionate about creating seamless user experiences and writing clean, maintainable
                code that scales with business needs.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-lg px-3 sm:px-4 py-2">
                <span className="text-cyan-400 font-medium text-sm sm:text-base">2+ Years Experience</span>
              </div>
              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-lg px-3 sm:px-4 py-2">
                <span className="text-purple-400 font-medium text-sm sm:text-base">5+ Projects Delivered</span>
              </div>
              <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-lg px-3 sm:px-4 py-2">
                <span className="text-blue-400 font-medium text-sm sm:text-base">Full Stack Specialist</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        y: [0, -25, 0],
                      }
                    : {}
                }
                transition={{
                  opacity: { duration: 0.8, delay: 0.4 + index * 0.1 },
                  y: {
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                    delay: index * 0.5,
                  },
                }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 sm:p-6 hover:border-cyan-500/30 transition-all duration-300 cursor-pointer"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2 text-base sm:text-lg">{feature.title}</h3>
                <p className="text-slate-400 text-sm sm:text-base">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
