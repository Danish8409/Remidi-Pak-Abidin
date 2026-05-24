"use client"

import { motion } from "framer-motion"
import { Github, Instagram } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

const roles = ["Web Developer", "Siswa RPL", "UI Designer", "Next.js Enthusiast"]

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  )
}

// Ganti path gambar di bawah ini dengan foto Anda
// Taruh file gambar di folder public/images/
const PROFILE_IMAGE = "/images/danishf.png"

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, isDeleting ? 50 : 100)
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Soft Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full bg-[#E8DFD0]/40 blur-[120px]"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ top: "10%", left: "10%" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full bg-[#D4C4A8]/30 blur-[100px]"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{ top: "40%", right: "10%" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-[#F0E6D8]/30 blur-[80px]"
          animate={{
            x: [0, 50, 0],
            y: [0, -80, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ bottom: "10%", left: "30%" }}
        />
      </div>

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B8956C]/10 border border-[#B8956C]/30 mb-6"
            >
              <span className="text-lg">👋</span>
              <span className="text-sm text-[#B8956C]">Terbuka untuk Proyek</span>
            </motion.div>

            {/* Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#3D3428] mb-4 leading-tight">
              Halo, Saya{" "}
              <span className="relative">
                <span className="text-[#B8956C]">Danish Fathurahman</span>
                <motion.span
                  className="absolute -bottom-2 left-0 h-[3px] bg-gradient-to-r from-[#B8956C] to-transparent"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </h1>

            {/* Typewriter */}
            <div className="h-8 mb-6">
              <span className="text-xl text-[#5A4D3B]">
                {displayText}
                <span className="animate-pulse text-[#B8956C]">|</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-[#5A4D3B]/80 text-lg mb-8 max-w-lg leading-relaxed">
              Siswa bersemangat dari SMK Telkom Malang, menciptakan pengalaman web modern dengan kode yang bersih dan desain yang kreatif.
            </p>

            {/* Motto */}
            <p className="text-[#B8956C]/80 text-sm italic mb-8 border-l-2 border-[#B8956C]/50 pl-4">
              &ldquo;Better late than never, but never late is better&rdquo;
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <motion.a
                href="#portofolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-[#B8956C] text-white font-semibold rounded-lg hover:bg-[#A68459] transition-colors shadow-md"
              >
                Lihat Karya Saya
              </motion.a>
              <motion.a
                href="#kontak"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-[#B8956C] text-[#B8956C] font-semibold rounded-lg hover:bg-[#B8956C]/10 transition-colors"
              >
                Hubungi Saya
              </motion.a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              <motion.a
                href="https://github.com/Danish8409"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 rounded-full bg-[#B8956C]/10 border border-[#B8956C]/20 text-[#5A4D3B] hover:text-[#B8956C] hover:border-[#B8956C]/50 transition-all"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/danishfftrr/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 rounded-full bg-[#B8956C]/10 border border-[#B8956C]/20 text-[#5A4D3B] hover:text-[#B8956C] hover:border-[#B8956C]/50 transition-all"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="https://www.tiktok.com/@hoomanstfuu"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 rounded-full bg-[#B8956C]/10 border border-[#B8956C]/20 text-[#5A4D3B] hover:text-[#B8956C] hover:border-[#B8956C]/50 transition-all"
              >
                <TikTokIcon className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Rotating Border */}
              <motion.div
                className="absolute -inset-2 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, #B8956C, transparent, #B8956C)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              {/* Glow Effect */}
              <div className="absolute -inset-4 rounded-full bg-[#B8956C]/20 blur-xl" />
              {/* Image Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-[#FFFDF8] shadow-lg">
                <Image
                  src={PROFILE_IMAGE}
                  alt="Danish Fathurahman"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-[#B8956C]/50 flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-[#B8956C]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
