"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  Github,
  Linkedin,
  ExternalLink,
  Download,
  Code2,
  Calendar,
} from "lucide-react";
import FluidText from "./fluid-text";

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      const isMobile = window.innerWidth < 768;
      const offset = isMobile ? 80 : 100;
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "SriHariBoya_Resume.pdf";
    link.click();
  };

  const stats = [
    { icon: Code2, label: "Projects", value: "5+" },
    { icon: Calendar, label: "Experience", value: "2+ Years" },
  ];

  const techStack = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Supabase",
    "Tailwind",
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-20"
    >
      {/* Floating elements - hidden on mobile for performance */}
      <div className="hidden sm:block">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-4 sm:left-10 w-12 h-12 sm:w-20 sm:h-20 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -3, 0] }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-32 sm:top-40 right-4 sm:right-20 w-10 h-10 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-32 sm:bottom-40 left-4 sm:left-20 w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-xl"
        />
      </div>

      <div className="max-w-7xl mx-auto container-padding w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="space-y-3 sm:space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-cyan-400 text-base sm:text-lg font-medium"
              >
                Hello, I'm
              </motion.p>

              <FluidText
                text="Sri Hari Boya"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent leading-tight"
                delay={0.4}
              />

              <FluidText
                text="Full Stack Developer"
                className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-300 font-light"
                delay={0.8}
              />

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed px-4 sm:px-0"
              >
                A passionate{" "}
                <span className="text-cyan-400 font-semibold">vibe coder</span>{" "}
                specialized in building scalable SaaS platforms with modern
                JavaScript stacks. Transforming ideas into digital reality with
                clean, efficient code.
              </motion.p>
            </div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="space-y-3"
            >
              <p className="text-slate-500 text-sm font-medium">Tech Stack</p>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {techStack.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.5 + index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-2 sm:px-3 py-1 bg-gradient-to-r from-slate-800/50 to-slate-700/50 border border-slate-600/50 rounded-full text-slate-300 text-xs sm:text-sm font-medium hover:border-cyan-400/50 transition-all duration-300"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              className="flex justify-center lg:justify-start space-x-3 sm:space-x-4"
            >
              <motion.a
                href="https://linkedin.com/in/sri-hari-boya62"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 sm:p-3 bg-slate-800 rounded-full text-cyan-400 hover:bg-slate-700 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              >
                <Linkedin size={16} className="sm:w-5 sm:h-5" />
              </motion.a>
              <motion.a
                href="https://github.com/Srihari62"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 sm:p-3 bg-slate-800 rounded-full text-cyan-400 hover:bg-slate-700 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              >
                <Github size={16} className="sm:w-5 sm:h-5" />
              </motion.a>
              <motion.a
                href="https://srihariboya.me"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 sm:p-3 bg-slate-800 rounded-full text-cyan-400 hover:bg-slate-700 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              >
                <ExternalLink size={16} className="sm:w-5 sm:h-5" />
              </motion.a>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2 }}
              className="pt-4"
            >
              <motion.button
                onClick={downloadResume}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium py-2.5 sm:py-3 px-6 sm:px-8 rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 flex items-center space-x-2 mx-auto lg:mx-0 text-sm sm:text-base"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right side - Image and Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6 sm:space-y-8 order-1 lg:order-2"
          >
            {/* Profile Image */}
            <div className="relative mx-auto w-fit">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 p-1 blur-sm"
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 p-1"
              >
                <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden">
                  <img
                    src="/Profilepic.jpeg"
                    alt="Sri Hari Boya"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 bg-gradient-to-r from-green-400 to-emerald-400 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-lg"
              >
                Available for work
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-4 bg-gradient-to-r from-orange-400 to-red-400 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-lg"
              >
                🚀 Building Web Services
              </motion.div>
            </div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 gap-3 sm:gap-4 max-w-sm mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-3 sm:p-4 text-center hover:border-cyan-500/30 transition-all duration-300"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <stat.icon className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-slate-400 text-xs sm:text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="bg-gradient-to-r from-slate-800/30 to-slate-900/30 backdrop-blur-sm border border-slate-700/30 rounded-xl p-4 sm:p-6 text-center max-w-sm mx-auto"
            >
              <p className="text-slate-300 italic text-base sm:text-lg mb-2">
                "Merging art and logic into interaction."
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator - Hidden on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="hidden sm:block absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToAbout}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="text-cyan-400 hover:text-cyan-300 transition-colors flex flex-col items-center space-y-1 sm:space-y-2"
          >
            <span className="text-xs sm:text-sm">Scroll to explore</span>
            <ArrowDown size={20} className="sm:w-6 sm:h-6" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
