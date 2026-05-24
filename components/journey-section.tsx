"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Baby, BookOpen, School, Monitor, GraduationCap } from "lucide-react"

const milestones = [
  {
    year: "2009",
    title: "Lahir di Surabaya",
    description: "Memulai perjalanan hidup pada tanggal 8 April 2009",
    icon: <Baby className="w-5 h-5" />,
  },
  {
    year: "2015",
    title: "SDIT ATTAQWA Surabaya",
    description: "Memulai pendidikan dasar di SDIT ATTAQWA Surabaya",
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    year: "2021",
    title: "Al-izzah Leadership School",
    description: "Melanjutkan ke sekolah menengah pertama di Al-izzah Leadership School",
    icon: <School className="w-5 h-5" />,
  },
  {
    year: "2024",
    title: "SMK Telkom Malang",
    description: "Terdaftar di SMK Telkom Malang, jurusan Rekayasa Perangkat Lunak (RPL)",
    icon: <Monitor className="w-5 h-5" />,
    current: true,
  },
  {
    year: "2027",
    title: "IUP UGM - Teknik",
    description: "Target masuk International Undergraduate Program (IUP) UGM jurusan Teknik. Saat ini sedang mempersiapkan diri dengan mengikuti course IELTS dan bimbel khusus IUP",
    icon: <GraduationCap className="w-5 h-5" />,
    future: true,
  },
]

export function JourneySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="perjalanan" className="relative py-32 bg-[#FAF6EF]" ref={ref}>
      {/* Background Number */}
      <div className="absolute top-20 right-10 text-[200px] font-serif font-bold text-[#B8956C]/[0.05] select-none">
        03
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
            Perjalanan{" "}
            <span className="text-[#B8956C]">Saya</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#B8956C] to-transparent mx-auto" />
          <p className="mt-4 text-[#5A4D3B]/60 max-w-lg mx-auto">
            Perjalanan hidup yang membentuk siapa saya hari ini
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#B8956C] via-[#B8956C]/50 to-transparent hidden md:block" />
          <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#B8956C] via-[#B8956C]/50 to-transparent md:hidden" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#B8956C] z-10">
                  {milestone.current && (
                    <span className="absolute inset-0 rounded-full bg-[#B8956C] animate-ping opacity-75" />
                  )}
                </div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-[45%] ${index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                  <div className="p-6 rounded-2xl bg-white backdrop-blur-xl border border-[#B8956C]/20 hover:border-[#B8956C]/40 transition-colors group shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#B8956C]/10 flex items-center justify-center text-[#B8956C] group-hover:bg-[#B8956C]/20 transition-colors">
                        {milestone.icon}
                      </div>
                      <span className="font-serif text-xl text-[#B8956C] font-bold">
                        {milestone.year}
                      </span>
                      {milestone.current && (
                        <span className="px-2 py-1 text-xs bg-[#B8956C]/20 text-[#B8956C] rounded-full">
                          Sekarang
                        </span>
                      )}
                      {milestone.future && (
                        <span className="px-2 py-1 text-xs bg-[#4A90A4]/20 text-[#4A90A4] rounded-full">
                          Target
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[#3D3428] mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-[#5A4D3B]/70 text-sm">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
