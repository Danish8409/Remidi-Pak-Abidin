"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const skills = [
  { name: "HTML", icon: "🌐" },
  { name: "CSS", icon: "🎨" },
  { name: "JavaScript", icon: "⚡" },
  { name: "Python", icon: "🐍" },
  { name: "Next.js", icon: "▲" },
  { name: "UI/UX Design", icon: "✨" },
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="keahlian" className="relative py-32 bg-[#FAF6EF]" ref={ref}>
      {/* Background Number */}
      <div className="absolute top-20 right-10 text-[200px] font-serif font-bold text-[#B8956C]/[0.05] select-none">
        05
      </div>

      <div className="relative z-10 max-w-[1100px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D3428] mb-4">
            Keahlian{" "}
            <span className="text-[#B8956C]">Saya</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#B8956C] to-transparent mx-auto" />
          <p className="mt-4 text-[#5A4D3B]/60 max-w-lg mx-auto">
            Teknologi dan tools yang saya gunakan untuk mewujudkan ide menjadi kenyataan
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group"
            >
              <div className="px-6 py-4 rounded-xl bg-white backdrop-blur-xl border border-[#B8956C]/20 hover:border-[#B8956C]/50 hover:shadow-lg transition-all duration-300 cursor-default shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="text-[#3D3428] font-medium group-hover:text-[#B8956C] transition-colors">
                    {skill.name}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
