"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code, Lightbulb, Rocket } from "lucide-react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { icon: <Rocket className="w-5 h-5" />, value: "2+", label: "Proyek" },
    { icon: <Code className="w-5 h-5" />, value: "3+", label: "Skill Dikuasai" },
    { icon: <Lightbulb className="w-5 h-5" />, value: "1", label: "Tahun Coding" },
  ]

  return (
    <section id="tentang" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background Number */}
      <div className="absolute top-20 left-10 text-[200px] font-serif font-bold text-[#B8956C]/[0.05] select-none">
        02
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
            Tentang{" "}
            <span className="text-[#B8956C]">Saya</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-[#B8956C] to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Quote Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="p-8 rounded-2xl bg-[#FAF6EF] backdrop-blur-xl border border-[#B8956C]/20 shadow-sm">
              <div className="text-6xl text-[#B8956C] font-serif leading-none mb-4">&ldquo;</div>
              <p className="text-xl text-[#5A4D3B] italic leading-relaxed">
                Better late than never, but never late is better.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#B8956C] to-[#D4C4A8] flex items-center justify-center">
                  <span className="text-white font-bold">DF</span>
                </div>
                <div>
                  <p className="text-[#3D3428] font-semibold">Danish Fathurahman</p>
                  <p className="text-[#5A4D3B]/60 text-sm">Moto Hidup</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-[#5A4D3B] text-lg leading-relaxed mb-6">
              Saya adalah developer muda yang penuh semangat, saat ini bersekolah di{" "}
              <span className="text-[#B8956C]">SMK Telkom Malang</span>, jurusan Rekayasa Perangkat Lunak (RPL). 
              Perjalanan saya di dunia teknologi dimulai dari rasa penasaran dan telah berkembang menjadi 
              passion yang mendalam untuk menciptakan aplikasi web yang bersih, fungsional, dan indah.
            </p>
            <p className="text-[#5A4D3B]/80 text-lg leading-relaxed mb-8">
              Lahir pada 8 April 2009, saya percaya bahwa setiap baris kode adalah kesempatan untuk belajar 
              dan menciptakan sesuatu yang bermakna. Saya terus mengeksplorasi teknologi baru dan 
              mendorong batas dari apa yang bisa saya bangun.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="p-4 rounded-xl bg-[#FAF6EF] backdrop-blur border border-[#B8956C]/20 text-center group hover:border-[#B8956C]/50 transition-colors shadow-sm"
                >
                  <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-[#B8956C]/10 flex items-center justify-center text-[#B8956C] group-hover:bg-[#B8956C]/20 transition-colors">
                    {stat.icon}
                  </div>
                  <p className="text-2xl font-bold text-[#3D3428]">{stat.value}</p>
                  <p className="text-sm text-[#5A4D3B]/60">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
