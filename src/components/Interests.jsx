import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Palette, Music, BookOpen, Camera, Plane, Coffee, Heart, Sparkles } from 'lucide-react'

const Interests = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const interests = [
    {
      icon: Palette,
      title: 'Design & Creativity',
      description: 'Passionate about UI/UX design, creating aesthetic visuals, and bringing ideas to life through Figma and Canva',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      icon: Music,
      title: 'Music',
      description: 'Love exploring different genres of music and finding inspiration in melodies',
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      icon: BookOpen,
      title: 'Reading & Learning',
      description: 'Constantly exploring new technologies, reading tech blogs, and staying updated with industry trends',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Camera,
      title: 'Photography',
      description: 'Capturing moments and perspectives through the lens, appreciating the art of visual storytelling',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      icon: Plane,
      title: 'Travel & Exploration',
      description: 'Eager to explore new places, cultures, and experiences around the world',
      gradient: 'from-orange-500 to-amber-500'
    },
    {
      icon: Coffee,
      title: 'Coffee & Conversations',
      description: 'Enjoying deep conversations over a good cup of coffee, discussing ideas and innovations',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Heart,
      title: 'Community Building',
      description: 'Leading design teams and contributing to entrepreneurship initiatives at IIIT Hyderabad',
      gradient: 'from-red-500 to-pink-500'
    },
    {
      icon: Sparkles,
      title: 'Innovation & Problem Solving',
      description: 'Thriving on challenges and finding creative solutions to complex problems',
      gradient: 'from-violet-500 to-purple-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="interests" className="py-20 md:py-32 relative bg-pastel-mauve overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-1/2 -right-1/2 w-[800px] h-[800px] bg-accent-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-1/2 -left-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              My <span className="bg-gradient-to-r from-pastel-rose to-pastel-blush bg-clip-text text-transparent">Interests</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Beyond coding, here's what makes me tick and keeps me inspired
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 relative overflow-hidden group cursor-pointer"
              >
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-pastel-rose to-pastel-peach opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="mb-4">
                    <interest.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-3">
                    {interest.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {interest.description}
                  </p>
                </div>

                {/* Decorative Corner */}
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-pastel-rose to-pastel-peach opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-br from-pastel-blush to-pastel-peach rounded-2xl p-8 shadow-lg border border-pastel-rose max-w-3xl mx-auto">
              <Sparkles className="w-12 h-12 text-primary-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                Always Learning, Always Growing
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Whether it's leading design teams, exploring new technologies, or simply enjoying a creative pursuit, 
                each interest contributes to my growth as a developer and as a person.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Interests
