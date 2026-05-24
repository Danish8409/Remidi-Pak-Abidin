"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

// Ganti path gambar di bawah ini dengan screenshot proyek Anda
// Taruh file gambar di folder public/images/projects/
const projects = [
  {
    title: "Cleanhub",
    description: "Platform website untuk menghubungkan para relawan dalam kegiatan bersih-bersih lingkungan berbasis event. Pengguna dapat membuat, mencari, dan mengikuti aksi sosial seperti bersih pantai, sungai, atau pengelolaan sampah dengan lebih mudah dan terorganisir.",
    url: "https://app-ruddy-phi.vercel.app/",
    stack: ["HTML", "CSS", "JavaScript"],
    tag: "Aplikasi Web",
    image: "/images/projects/Cleanhub.png", // Ganti dengan screenshot Anda
  },
]

export function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="portofolio" className="relative py-32" ref={ref}>
      {/* Background Number */}
      <div className="absolute top-20 left-10 text-[200px] font-serif font-bold text-[#B8956C]/[0.05] select-none">
        06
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
            Karya{" "}
            <span className="text-[#B8956C]">Unggulan</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-[#B8956C] to-transparent" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="h-full rounded-2xl bg-[#FAF6EF] backdrop-blur-xl border border-[#B8956C]/20 hover:border-[#B8956C]/50 hover:shadow-lg transition-all duration-500 overflow-hidden shadow-sm">
                {/* Image */}
                <div className="relative h-48 bg-gradient-to-br from-[#E8DFD0] to-[#D4C4A8] border-b border-[#B8956C]/20 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Tag */}
                  <span className="absolute top-4 right-4 px-3 py-1 text-xs bg-[#B8956C]/20 text-[#B8956C] rounded-full backdrop-blur">
                    {project.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#3D3428] mb-3 group-hover:text-[#B8956C] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#5A4D3B]/70 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs bg-white text-[#5A4D3B]/80 rounded-full border border-[#B8956C]/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#B8956C] text-sm font-medium group/link"
                  >
                    <span className="relative">
                      Lihat Proyek
                      <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-[#B8956C] transition-all duration-300 group-hover/link:w-full" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
