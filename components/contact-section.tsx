"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Github, Instagram } from "lucide-react"

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  )
}

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Danish8409",
    icon: <Github className="w-5 h-5" />,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/danishfftrr/",
    icon: <Instagram className="w-5 h-5" />,
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@hoomanstfuu",
    icon: <TikTokIcon className="w-5 h-5" />,
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="kontak" className="relative py-32 bg-[#FAF6EF]" ref={ref}>
      {/* Background Number */}
      <div className="absolute top-20 right-10 text-[200px] font-serif font-bold text-[#B8956C]/[0.05] select-none">
        07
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
            Mari{" "}
            <span className="text-[#B8956C]">Terhubung</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#B8956C] to-transparent mx-auto" />
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <div className="p-8 sm:p-12 rounded-2xl bg-white backdrop-blur-xl border border-[#B8956C]/20 hover:border-[#B8956C]/40 transition-colors relative overflow-hidden shadow-sm">
            {/* Glow Effect */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[#B8956C]/10 to-transparent opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
            
            <div className="relative z-10 text-center">
              <p className="text-[#5A4D3B]/80 text-lg mb-8 leading-relaxed">
                Jangan ragu untuk menghubungi saya — selalu terbuka untuk kesempatan baru, kolaborasi, dan percakapan yang menarik.
              </p>

              {/* Social Links */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-3 text-[#5A4D3B] hover:text-[#B8956C] transition-colors group"
                  >
                    <span className="p-2 rounded-lg bg-[#B8956C]/10 group-hover:bg-[#B8956C]/20 transition-colors">
                      {link.icon}
                    </span>
                    <span className="relative">
                      {link.name}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-[#B8956C] transition-all duration-300 group-hover:w-full" />
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
