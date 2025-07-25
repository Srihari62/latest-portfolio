"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Calendar, Users, Zap, Shield } from "lucide-react";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentSlide, setCurrentSlide] = useState(0);

  const projects = [
    {
      title: "Avkash - Enterprise Leave Management System",
      company: "Zero8.Dev",
      url: "avkash.io",
      description:
        "A comprehensive enterprise leave management system with OAuth authentication, payment integration, and role-based access control.",
      image: "/avkash.png",
      technologies: [
        "Next.js",
        "Supabase",
        "TypeScript",
        "Tailwind CSS",
        "Razorpay",
      ],
      features: [
        "OAuth authentication with Google & Slack",
        "Razorpay payment gateway integration",
        "Role-based access control with manager approval workflows",
        "Automated backup systems with 99.99% data availability",
        "Reduced manual processing by 80%",
      ],
      highlights: [
        { icon: Shield, text: "Maximum Security" },
        { icon: Zap, text: "80% Automation" },
        { icon: Users, text: "Multi-role" },
      ],
    },
    {
      title: "MyProdxn - Real-time Social Media Platform",
      company: "Zero8.Dev",
      url: "myprodxn.com",
      description:
        "A real-time social media platform with intelligent user search, OAuth authentication, and real-time chat functionality.",
      image: "/myProdxn.png",
      technologies: [
        "Next.js",
        "Supabase",
        "PostgreSQL",
        "TypeScript",
        "Tailwind CSS",
      ],
      features: [
        "OAuth with Google, LinkedIn, Facebook",
        "Intelligent user search with PostgreSQL trigrams",
        "Real-time chat system using Supabase Realtime",
        "95% search accuracy with fuzzy matching",
        "50% improved page load times through optimization",
      ],
      highlights: [
        { icon: Zap, text: "Real-time Chat" },
        { icon: Users, text: "95% Accuracy" },
        { icon: Shield, text: "Multi-OAuth" },
      ],
    },
    {
      title: "Advaitha Real-Estate App",
      company: "Freelance",
      url: "www.advaitharealtors.com",
      description:
        "A fully responsive real estate website with modern UI/UX, showcasing properties with pixel-perfect design across all devices.",
      image: "/advaitha.png",
      technologies: ["React.js", "Tailwind CSS", "Responsive Design"],
      features: [
        "Fully responsive design across all devices",
        "Modern UI/UX with property showcases",
        "Pixel-perfect responsiveness",
        "End-to-end development and deployment",
        "Cross-device compatibility optimization",
      ],
      highlights: [
        { icon: Users, text: "Cross-device" },
        { icon: Zap, text: "Modern UI/UX" },
        { icon: Shield, text: "Production Ready" },
      ],
    },
  ];

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-responsive-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6">
            Featured Projects
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-4 sm:mb-6" />
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            A showcase of my recent work, featuring full-stack applications,
            SaaS platforms, and innovative solutions
          </p>
        </motion.div>

        {/* Slider Container */}
        <div className="relative">
          {/* Slides */}
          <div className="overflow-hidden rounded-2xl">
            <motion.div
              animate={{ x: -currentSlide * 100 + "%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex"
            >
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className="w-full flex-shrink-0 px-2 sm:px-4 lg:px-8"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={
                      isInView && currentSlide === index
                        ? { opacity: 1, y: 0 }
                        : {}
                    }
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center"
                  >
                    <motion.div
                      whileHover={{ scale: 1.02, rotateY: 2 }}
                      className="relative group order-2 lg:order-1"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                      <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300">
                        <img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-48 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                        <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                          <div className="flex flex-wrap gap-2">
                            {project.highlights.map((highlight, i) => (
                              <div
                                key={i}
                                className="flex items-center gap-1 bg-slate-900/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1"
                              >
                                <highlight.icon className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
                                <span className="text-xs text-white">
                                  {highlight.text}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    <div className="space-y-4 sm:space-y-6 order-2 lg:order-2">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-cyan-400 text-sm font-medium">
                            {project.company}
                          </span>
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-slate-400" />
                        </div>
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
                          {project.title}
                        </h3>
                        <p className="text-slate-300 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-3 sm:space-y-4">
                        <h4 className="text-base sm:text-lg font-semibold text-cyan-400">
                          Key Features
                        </h4>
                        <ul className="space-y-1.5 sm:space-y-2">
                          {project.features.slice(0, 4).map((feature, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              animate={
                                isInView && currentSlide === index
                                  ? { opacity: 1, x: 0 }
                                  : {}
                              }
                              transition={{
                                duration: 0.5,
                                delay: 0.3 + i * 0.1,
                              }}
                              className="text-slate-400 text-xs sm:text-sm flex items-start"
                            >
                              <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-cyan-400 rounded-full mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0" />
                              <span className="flex-1">{feature}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 sm:space-y-4">
                        <h4 className="text-base sm:text-lg font-semibold text-purple-400">
                          Technologies
                        </h4>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {project.technologies.map((tech, i) => (
                            <motion.span
                              key={i}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={
                                isInView && currentSlide === index
                                  ? { opacity: 1, scale: 1 }
                                  : {}
                              }
                              transition={{
                                duration: 0.5,
                                delay: 0.5 + i * 0.05,
                              }}
                              className="px-2 sm:px-3 py-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs font-medium"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                        <motion.a
                          href={`https://${project.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 text-sm sm:text-base"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Live Demo</span>
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-2 sm:gap-3 mt-6 sm:mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "bg-gradient-to-r from-cyan-400 to-purple-400 scale-125"
                    : "bg-slate-600 hover:bg-slate-500"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
