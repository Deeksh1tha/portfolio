import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Github, Calendar } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: 'Crypto Base',
      date: 'Oct. 2023',
      technologies: ['Python3', 'MySQL', 'RDBMS'],
      description: [
        'Managed database operations for transactions, cryptocurrencies, and users. Implemented CRUD functionalities',
        'Developed a Python CLI with database management',
        'Implemented object-oriented programming practices such as inheritance to create different account types and databases'
      ],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'LogBook',
      date: 'April 2025',
      technologies: ['Python', 'Supabase', 'React', 'FastAPI'],
      description: [
        'Built an AI-powered web application for event and timestamp management using Supabase, React, and FastAPI',
        'Implemented secure user authentication, session management, and password reset functionality',
        'Designed features for semantic search across notes and logs, AI-driven text summarization, and automatic image-to-text extraction using machine learning',
        'Integrated OpenAI API to enable intelligent text processing and user runtime'
      ],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'C-shell',
      date: 'Sep. 2023',
      technologies: ['C', 'Linux System Calls'],
      description: [
        'Developed a custom command-line interface (CLI) shell in C, featuring command execution I/O redirection, piping, process management, custom commands, and networking capabilities'
      ],
      gradient: 'from-green-500 to-teal-500'
    },
    {
      title: 'Network file system',
      date: 'Nov. 2023',
      technologies: ['C', 'C++', 'POSIX sockets'],
      description: [
        'Designed and built a Distributed File System using Socket Programming. The key features of the system include CRUD file operations, copy and move functionality, support for concurrent clients, data caching, data replication, and efficient load balancing across multiple storage servers'
      ],
      gradient: 'from-orange-500 to-red-500'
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-display font-bold text-center mb-8"
          >
            Featured <span className="bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent">Projects</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-slate-600 text-center mb-12 flex items-center justify-center gap-2"
          >
            <span>Scroll to explore all projects</span>
            <svg className="w-5 h-5 animate-bounce-horizontal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.p>

          <div className="overflow-x-auto pb-8 -mx-4 px-4 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8 relative">
            <div className="flex gap-6 min-w-max">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-xl group w-[400px] flex-shrink-0"
                >
                {/* Cover Photo Section */}
                <div className={`h-48 bg-gradient-to-br ${index % 4 === 0 ? 'from-pastel-rose to-pastel-blush' : index % 4 === 1 ? 'from-pastel-blush to-pastel-peach' : index % 4 === 2 ? 'from-pastel-peach to-pastel-mauve' : 'from-pastel-mauve to-pastel-rose'} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                      {index % 4 === 0 ? '⚡' : index % 4 === 1 ? '🎨' : index % 4 === 2 ? '🚀' : '💡'}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-6 right-6">
                    <h3 className="text-2xl font-bold text-slate-800">{project.title}</h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <div className="flex items-center space-x-2 text-slate-500 text-xs mb-4">
                    <Calendar className="w-3 h-3" />
                    <span>{project.date}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-pastel-peach rounded-full text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Show only first 2 description points */}
                  <ul className="space-y-2 text-slate-600 text-sm">
                    {project.description.slice(0, 2).map((item, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-pastel-rose mt-1 flex-shrink-0 font-bold">▹</span>
                        <span className="line-clamp-2">{item}</span>
                      </li>
                    ))}
                    {project.description.length > 2 && (
                      <li className="text-slate-500 text-xs font-medium mt-2">
                        +{project.description.length - 2} more features
                      </li>
                    )}
                  </ul>
                </div>
              </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
