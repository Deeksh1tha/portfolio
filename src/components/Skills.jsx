import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Wrench, Award } from 'lucide-react'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: 'Languages',
      icon: Code2,
      skills: ['Python', 'C/C++', 'HTML', 'CSS', 'JavaScript', 'SQL', 'Assembly Language x86'],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Developer Tools',
      icon: Wrench,
      skills: ['Git', 'VS Code', 'Android Studio', 'Pycharm', 'Vim', 'Canva', 'Figma', 'IntelliJ'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Technologies/Frameworks',
      icon: Code2,
      skills: ['Linux', 'GitHub', 'React', 'React-native', 'WebSockets', 'Arduino'],
      gradient: 'from-green-500 to-teal-500'
    }
  ]

  const achievements = [
    {
      title: 'Alumni Cell',
      role: 'Head of Design Team',
      period: 'Monsoon 2023 - Monsoon 2025',
      location: 'IIIT Hyderabad'
    },
    {
      title: 'Entrepreneurship Cell',
      role: 'Member of Design Team',
      period: 'Spring 2024 - Monsoon 2025',
      location: 'IIIT Hyderabad'
    },
    {
      title: 'JEE MAINS 2022',
      role: 'Secured AIR 1022 out of 10 Lakh Students',
      period: '',
      location: ''
    },
    {
      title: 'AP EAMCET 2022',
      role: 'Secured Rank 282 (C.R.L) out of 2 Lakh participants',
      period: '',
      location: ''
    },
    {
      title: 'AP Unified Council 2019',
      role: 'Secured 1st place',
      period: '',
      location: ''
    }
  ]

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 }
    }
  }

  return (
    <>
      {/* Technical Skills Section */}
      <section id="skills" className="py-20 md:py-32 relative bg-pastel-mauve">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Technical <span className="bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent">Skills</span>
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200"
                >
                  <category.icon className="w-8 h-8 text-primary-600 mb-6" />
                  <h3 className="text-2xl font-bold text-slate-800 mb-6">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <motion.span
                        key={i}
                        whileHover={{ scale: 1.1 }}
                        className="px-4 py-2 bg-slate-100 border border-slate-300 rounded-full text-sm text-slate-700 hover:border-primary-500 hover:text-primary-600 transition-all duration-300"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements & Extracurricular Section */}
      <section className="py-20 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
                Achievements & <span className="bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent">Extracurricular</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -3 }}
                    className="bg-pastel-peach rounded-xl p-6 shadow-md"
                  >
                    <div className="flex items-start space-x-4">
                      <Award className="w-6 h-6 text-primary-600" />
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-slate-800 mb-1">{achievement.title}</h4>
                        <p className="text-primary-400 text-sm mb-2">{achievement.role}</p>
                        {achievement.period && (
                          <div className="flex items-center space-x-4 text-slate-600 text-xs">
                            <span>{achievement.period}</span>
                            {achievement.location && <span>• {achievement.location}</span>}
                          </div>
                        )}
                      </div>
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

export default Skills
