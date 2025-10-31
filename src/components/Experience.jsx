import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      company: 'Goldman Sachs',
      role: 'Summer Analyst',
      location: 'Bengaluru, Karnataka',
      period: 'May. 2025 - Jul. 2025',
      description: [
        'Built a UI-driven automation system for SHARP, a self-hosted API reverse proxy (API Gateway)',
        'Designed an onboarding workflow where API developers authenticate via GitLab OAuth, select or create GitLab projects, and configure SHARP with minimal manual steps',
        'Reduced setup from 12+ manual steps to just a few guided UI interactions, improving developer experience and efficiency',
        'Collaborated with mentors to design backend integration with GitLab APIs for project validation, creation, and evaluation'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      company: 'Software Engineering Research Centre, IIIT Hyderabad',
      role: 'Sustainability of Software systems, Green Software',
      location: 'Hyderabad, Telangana',
      period: 'Jan. 2025 - Present',
      description: [
        'Developed a secure Electronic Health Record (EHR) shart'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      company: 'Care Coordination',
      role: 'Backend, App Developer',
      location: 'Hyderabad, Telangana',
      period: 'Mar. 2024 - May. 2024',
      description: [],
      color: 'from-green-500 to-teal-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section id="experience" className="py-20 md:py-32 relative bg-pastel-mauve">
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
            Work <span className="bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent">Experience</span>
          </motion.h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-pastel-rose/30 transform -translate-x-1/2" />
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Content Card */}
                  <div className="flex-1">
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-white rounded-2xl p-6 shadow-lg relative"
                    >
                      {/* Company Badge */}
                      <div className="inline-block px-4 py-1 bg-pastel-peach rounded-full mb-4">
                        <div className="flex items-center space-x-2">
                          <Briefcase className="w-4 h-4 text-primary-600" />
                          <span className="text-sm font-semibold text-slate-800">{exp.company}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-slate-800 mb-3">{exp.role}</h3>
                      
                      <div className="flex flex-wrap gap-3 text-slate-600 text-sm mb-4">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {exp.description.length > 0 && (
                        <ul className="space-y-2 text-slate-600 text-sm">
                          {exp.description.map((item, i) => (
                            <li key={i} className="flex items-start space-x-2">
                              <span className="text-pastel-rose mt-1 flex-shrink-0">▹</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex items-center justify-center flex-shrink-0">
                    <div className="w-4 h-4 rounded-full bg-pastel-rose border-4 border-pastel-mauve" />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
