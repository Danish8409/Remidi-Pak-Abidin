"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer className="relative py-8 bg-[#FFFDF8] border-t border-[#B8956C]/20">
      {/* Top Glow Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#B8956C]/50 to-transparent" />
      
      <div className="max-w-[1100px] mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-[#5A4D3B]/60 text-sm mb-2"
        >
          © 2025 Danish Fathurahman. Hak cipta dilindungi.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[#5A4D3B]/40 text-xs"
        >
          Dibuat dengan Next.js & Tailwind CSS
        </motion.p>
      </div>
    </footer>
  )
}
