"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import {
  Code,
  Database,
  Globe,
  Zap,
  Server,
  Smartphone,
  GitBranch,
  Cloud,
  Settings,
  Shield,
  CreditCard,
  Layout,
  Cpu,
  Monitor,
} from "lucide-react"

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const skillCategories = [
    {
      title: "Frontend",
      color: "from-cyan-400 to-blue-400",
      skills: [
        { name: "React.js", level: 90, icon: Code },
        { name: "Next.js", level: 90, icon: Globe },
        { name: "TypeScript", level: 80, icon: Code },
        { name: "JavaScript", level: 90, icon: Code },
        { name: "Tailwind CSS", level: 80, icon: Layout },
        { name: "HTML5/CSS3", level: 95, icon: Monitor },
      ],
    },
    {
      title: "Backend",
      color: "from-purple-400 to-pink-400",
      skills: [
        { name: "Node.js", level: 85, icon: Server },
        { name: "Express.js", level: 80, icon: Server },
        { name: "RESTful APIs", level: 90, icon: Globe },
        { name: "Supabase", level: 85, icon: Database },
        { name: "PostgreSQL", level: 80, icon: Database },
        { name: "Database Design", level: 75, icon: Cpu },
      ],
    },
    {
      title: "Tools & Platforms",
      color: "from-green-400 to-cyan-400",
      skills: [
        { name: "Git/GitHub", level: 90, icon: GitBranch },
        { name: "Vercel", level: 85, icon: Cloud },
        { name: "GitHub Actions", level: 75, icon: Settings },
        { name: "Postman", level: 80, icon: Globe },
        { name: "CI/CD", level: 80, icon: Settings },
        { name: "OAuth", level: 85, icon: Shield },
      ],
    },
    {
      title: "Specializations",
      color: "from-orange-400 to-red-400",
      skills: [
        { name: "Real-time Apps", level: 80, icon: Zap },
        { name: "Authentication", level: 90, icon: Shield },
        { name: "Performance Optimization", level: 85, icon: Zap },
        { name: "Payment Integration", level: 80, icon: CreditCard },
        { name: "Responsive Design", level: 85, icon: Smartphone },
        { name: "SaaS Development", level: 90, icon: Cloud },
      ],
    },
  ]

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-responsive-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6">
            Skills & Expertise
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
        </motion.div>

        {/* Mobile Slider */}
        {isMobile ? (
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                animate={{ x: -currentSlide * 100 + "%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="flex"
              >
                {skillCategories.map((category, categoryIndex) => (
                  <div key={category.title} className="w-full flex-shrink-0 px-4">
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={isInView && currentSlide === categoryIndex ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300"
                    >
                      <div className="mb-6">
                        <h3
                          className={`text-xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent mb-2`}
                        >
                          {category.title}
                        </h3>
                        <div className={`w-12 h-1 bg-gradient-to-r ${category.color} rounded-full`} />
                      </div>

                      <div className="space-y-4">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView && currentSlide === categoryIndex ? { opacity: 1, x: 0 } : {}}
                            transition={{
                              duration: 0.6,
                              delay: 0.2 + skillIndex * 0.05,
                            }}
                            className="space-y-2"
                          >
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <skill.icon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                                <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
                              </div>
                              <span className="text-slate-400 text-xs">{skill.level}%</span>
                            </div>
                            <div className="w-full bg-slate-700/50 rounded-full h-2">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={isInView && currentSlide === categoryIndex ? { width: `${skill.level}%` } : {}}
                                transition={{
                                  duration: 1,
                                  delay: 0.3 + skillIndex * 0.05,
                                }}
                                className={`h-2 bg-gradient-to-r ${category.color} rounded-full relative overflow-hidden`}
                              >
                                <motion.div
                                  animate={{ x: ["-100%", "100%"] }}
                                  transition={{
                                    duration: 2,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: "linear",
                                  }}
                                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                />
                              </motion.div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Mobile Slide Indicators */}
            <div className="flex justify-center gap-3 mt-8">
              {skillCategories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "bg-gradient-to-r from-cyan-400 to-purple-400 scale-125"
                      : "bg-slate-600 hover:bg-slate-500"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 sm:p-6 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="mb-4 sm:mb-6">
                  <h3
                    className={`text-lg sm:text-xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent mb-2`}
                  >
                    {category.title}
                  </h3>
                  <div className={`w-8 sm:w-12 h-1 bg-gradient-to-r ${category.color} rounded-full`} />
                </div>

                <div className="space-y-3 sm:space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.6,
                        delay: categoryIndex * 0.1 + skillIndex * 0.05,
                      }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <skill.icon className="w-3 h-3 sm:w-4 sm:h-4 text-slate-400 flex-shrink-0" />
                          <span className="text-slate-300 text-xs sm:text-sm font-medium">{skill.name}</span>
                        </div>
                        <span className="text-slate-400 text-xs">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-1.5 sm:h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            duration: 1,
                            delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3,
                          }}
                          className={`h-1.5 sm:h-2 bg-gradient-to-r ${category.color} rounded-full relative overflow-hidden`}
                        >
                          <motion.div
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "linear",
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-pink-500/5 rounded-2xl" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Always Learning & Growing</h3>
              <p className="text-slate-300 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks, tools, and best
                practices to stay at the cutting edge of web development and deliver innovative solutions.
              </p>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {["DSA", "Electron.js", "AI Tools Integration"].map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs sm:text-sm font-medium hover:scale-105 transition-transform duration-300"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
