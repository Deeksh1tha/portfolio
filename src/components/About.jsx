import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, MapPin, Calendar, Code, Sparkles, Award, Target } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const highlights = [
    {
      icon: Code,
      title: 'Full-Stack Developer',
      description: 'Building end-to-end solutions with modern technologies',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Sparkles,
      title: 'AI Enthusiast',
      description: 'Exploring machine learning and intelligent systems',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Award,
      title: 'Top Performer',
      description: 'AIR 1022 in JEE MAINS, Rank 282 in AP EAMCET',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      icon: Target,
      title: 'Problem Solver',
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <>
      {/* About Me Section */}
      <section id="about" className="py-20 md:py-32 relative bg-pastel-mauve overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pastel-purple/20 rounded-full blur-3xl"
          />
          
          {/* Decorative Shapes */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 right-20 hidden lg:block"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <rect x="20" y="20" width="40" height="40" fill="#dec3c3" opacity="0.3" rx="8"/>
            </svg>
          </motion.div>
          
          <motion.div
            animate={{ 
              x: [0, 20, 0],
              y: [0, -20, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 left-20 hidden lg:block"
          >
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="25" fill="#e7d3d3" opacity="0.4"/>
            </svg>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-display font-bold text-center mb-16"
          >
            About <span className="bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent">Me</span>
          </motion.h2>

          <motion.div variants={itemVariants} className="mb-20">
            {/* Main Content Card */}
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-white/40">
              <div className="grid md:grid-cols-3 gap-10">
                {/* Profile Info */}
                <div className="md:col-span-2 space-y-8">
                  <div>
                    <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent">
                      Hi, I'm Deekshitha! 👋
                    </h3>
                    <div className="w-20 h-1 bg-gradient-to-r from-pastel-rose to-pastel-blush rounded-full mb-6"></div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-2 h-2 bg-pastel-rose rounded-full mt-2"></div>
                      <p className="text-slate-700 leading-relaxed text-lg">
                        I'm a Computer Science student at <span className="font-semibold text-slate-900 bg-pastel-peach/30 px-2 py-0.5 rounded">IIIT Hyderabad</span>, 
                        passionate about building innovative solutions that make a difference. My journey in tech has been driven 
                        by curiosity and a love for problem-solving.
                      </p>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-2 h-2 bg-pastel-rose rounded-full mt-2"></div>
                      <p className="text-slate-700 leading-relaxed">
                        From developing <span className="font-semibold text-slate-900 bg-pastel-peach/30 px-2 py-0.5 rounded">AI-powered applications</span> to designing 
                        robust backend systems, I thrive on challenges that push me to learn and grow. My experience spans 
                        full-stack development, API design, and secure software systems, gained through internships at 
                        <span className="font-semibold text-slate-900 bg-pastel-peach/30 px-2 py-0.5 rounded"> Goldman Sachs</span> and research at 
                        <span className="font-semibold text-slate-900 bg-pastel-peach/30 px-2 py-0.5 rounded"> SERC IIIT Hyderabad</span>.
                      </p>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-2 h-2 bg-pastel-rose rounded-full mt-2"></div>
                      <p className="text-slate-700 leading-relaxed">
                        Beyond coding, I'm a design enthusiast, leading the design team at <span className="font-semibold text-slate-900 bg-pastel-peach/30 px-2 py-0.5 rounded">Alumni Cell</span> and contributing to 
                        the <span className="font-semibold text-slate-900 bg-pastel-peach/30 px-2 py-0.5 rounded">Entrepreneurship Cell</span> at IIIT Hyderabad. I believe in the power of combining technical skills 
                        with creative thinking to build solutions that are not just functional, but also beautiful.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Education & Location - Stacked Cards */}
                <div className="space-y-6">
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-pastel-rose/40 to-pastel-blush/40 rounded-2xl p-6 backdrop-blur-sm"
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <GraduationCap className="w-6 h-6 text-pastel-rose" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-800">Education</h4>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 mb-1">B.Tech Computer Science</p>
                    <p className="text-sm text-slate-700 mb-3">IIIT Hyderabad</p>
                    <div className="flex items-center space-x-2 text-xs text-slate-600 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>2022 - Present</span>
                    </div>
                    <div className="inline-block px-4 py-2 bg-white rounded-full shadow-sm">
                      <span className="text-slate-800 font-bold text-sm">GPA: 8.24/10</span>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-pastel-blush/50 to-pastel-peach/50 rounded-2xl p-6 backdrop-blur-sm"
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <MapPin className="w-6 h-6 text-pastel-rose" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-800">Location</h4>
                    </div>
                    <p className="text-slate-700 font-medium">Hyderabad, Telangana</p>
                    <p className="text-sm text-slate-600 mt-2">✨ Open to opportunities</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
        </div>
      </section>

      {/* What I Bring to the Table Section */}
      <section className="py-20 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
                What I Bring to the <span className="bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent">Table</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="card-gradient rounded-xl p-6 flex items-start space-x-4"
                  >
                    <item.icon className="w-8 h-8 text-primary-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default About
