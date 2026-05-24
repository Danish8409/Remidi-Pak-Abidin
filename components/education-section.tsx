"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap } from "lucide-react"

const education = [
  {
    school: "SDIT ATTAQWA Surabaya",
    years: "2015 - 2021",
    level: "Sekolah Dasar",
    description: "Tahun-tahun fondasi pendidikan dengan integrasi nilai-nilai Islam",
  },
  {
    school: "Al-izzah Leadership School",
    years: "2021 - 2024",
    level: "Sekolah Menengah Pertama",
    description: "Mengembangkan keterampilan kepemimpinan dan pembentukan karakter",
  },
  {
    school: "SMK Telkom Malang",
    years: "2024 - Sekarang",
    level: "SMK - Jurusan RPL",
    description: "Saat ini menempuh jurusan Rekayasa Perangkat Lunak",
    current: true,
  },
]

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="pendidikan" className="relative py-32" ref={ref}>
      {/* Background Number */}
      <div className="absolute top-20 left-10 text-[200px] font-serif font-bold text-[#B8956C]/[0.05] select-none">
        04
      </div>

      <div className="relative z-10 max-w-[1100px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D3428] mb-4">
            <span className="text-[#B8956C]">Pendidikan</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-[#B8956C] to-transparent" />
        </motion.div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group"
            >
              <div className="h-full p-6 rounded-2xl bg-[#FAF6EF] backdrop-blur-xl border border-[#B8956C]/20 hover:border-[#B8956C]/50 transition-all duration-300 relative overflow-hidden shadow-sm">
                {/* Gold accent line */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#B8956C] to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#B8956C]/10 flex items-center justify-center text-[#B8956C] mb-4 group-hover:bg-[#B8956C]/20 transition-colors">
                  <GraduationCap className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-[#3D3428] flex-1">
                    {edu.school}
                  </h3>
                  {edu.current && (
                    <span className="px-2 py-1 text-xs bg-[#B8956C] text-white rounded-full font-semibold animate-pulse">
                      Sekarang
                    </span>
                  )}
                </div>
                
                <p className="text-[#B8956C] text-sm font-medium mb-1">
                  {edu.level}
                </p>
                <p className="text-[#5A4D3B]/60 text-sm mb-3">
                  {edu.years}
                </p>
                <p className="text-[#5A4D3B]/70 text-sm">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
