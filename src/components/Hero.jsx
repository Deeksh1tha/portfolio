import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, ChevronDown } from 'lucide-react'

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Deeksh1tha', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/deekshitha-sagiraju-bb438a257', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:sldeekshitha456@gmail.com', label: 'Email' },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-pastel-lightGray/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pastel-lavender/30 rounded-full blur-3xl"
        />
        
        {/* Decorative Illustrations */}
        {/* <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 hidden lg:block"
        >
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="50" fill="#f0e4e4" opacity="0.6"/>
            <circle cx="60" cy="60" r="35" fill="#e7d3d3" opacity="0.6"/>
            <circle cx="60" cy="60" r="20" fill="#dec3c3" opacity="0.6"/>
          </svg>
        </motion.div> */}
        
        {/* <motion.div
          animate={{ 
            y: [0, 15, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 left-10 hidden lg:block"
        >
          <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
            <path d="M50 10 L90 90 L10 90 Z" fill="#f0e4e4" opacity="0.5"/>
            <path d="M50 30 L75 75 L25 75 Z" fill="#e7d3d3" opacity="0.5"/>
          </svg>
        </motion.div> */}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Name */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="text-primary-600 text-lg md:text-xl mb-4 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hello, I'm
            </motion.p>
            <motion.h1
              className="font-display mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="text-5xl md:text-6xl lg:text-7xl text-slate-800 mb-2">Deekshitha</div>
              <div className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent pb-2">Sagiraju</div>
            </motion.h1>
          </motion.div>

          {/* Right Side - Info & Actions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.p
              className="text-xl md:text-2xl text-slate-700 mb-6 font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Computer Science Student & Software Developer
            </motion.p>
            <motion.p
              className="text-lg text-slate-600 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Passionate about building innovative solutions and exploring the intersection of technology and creativity
            </motion.p>

            {/* Social Links */}
            <motion.div
              className="flex space-x-4 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white hover:bg-primary-50 border border-slate-200 hover:border-primary-400 transition-all duration-300 shadow-sm"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  <social.icon className="w-6 h-6 text-slate-700" />
                </motion.a>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <motion.a
                href="#contact"
                className="px-8 py-4 bg-gradient-to-r from-pastel-rose to-pastel-blush rounded-full text-slate-800 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="#projects"
                className="px-8 py-4 bg-white border border-slate-300 rounded-full text-slate-700 font-semibold hover:bg-slate-50 hover:border-primary-500 transition-all duration-300 shadow-sm text-center"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8 text-primary-600" />
      </motion.div>
    </section>
  )
}

export default Hero
