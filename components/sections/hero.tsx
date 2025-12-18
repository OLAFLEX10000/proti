"use client"

import React from "react"
import { motion, Variants } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle } from "lucide-react"

export function Hero({ className = "w-6 h-6", fill = "#fff" }): React.JSX.Element {
  // Animation variants with explicit TypeScript types
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1] // Custom "premium" cubic-bezier
      },
    },
  }

  return (
    <section className="relative overflow-hidden bg-[#E53935] text-white py-24 md:py-40">
      {/* Background Accent for Depth */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        aria-hidden="true"
      >
        <div className="absolute -top-[10%] -right-[5%] w-[400px] h-[400px] rounded-full
         bg-orange-500 blur-[120px]" />
      </div>

      <motion.div 
        className="max-w-6xl mx-auto px-4 md:px-6 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main headline */}
        <motion.h1 
          variants={itemVariants}
          className="text-4xl md:text-7xl font-bold text-center text-balance leading-tight mb-6 tracking-tight"
          style={{ fontFamily: "'PT Sans', sans-serif" }}
        >
          Real Estate <span className="text-[#ff7951]">Made Simple</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-center text-balance max-w-2xl mx-auto mb-10 text-red-50/90 leading-relaxed"
        >
          Invest Smart, Grow Wealth. Access affordable land, reliable logistics investments, 
          and flexible payment plans in Lagos & Ogun.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button 
            size="lg" 
            className="w-full sm:w-auto bg-white text-[#E53935] hover:bg-[#F6E0E0] font-bold px-8 h-14 rounded-lg shadow-xl transition-all"
          >
            View Properties
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <Button 
            size="lg" 
            variant="outline" 
            className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 bg-transparent font-bold px-8 h-14 rounded-lg transition-all"
          >
            Start Investment
          </Button>

          {/* WhatsApp CTA with Motion Interaction */}
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="https://wa.me/2347035515672?text=Hi%2C%20I%27m%20interested%20in%20learning%20more%20about%20ProptiBaank"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white px-8 h-14 rounded-lg font-bold shadow-lg transition-colors"
          >
             <svg
      className={className}
      viewBox="0 0 32 32"
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16 3C9.373 3 4 8.373 4 15c0 2.636.864 5.078 2.318 7.072L4 29l7.073-2.318A11.93 11.93 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm6.2 17.767c-.26.73-1.534 1.41-2.138 1.49-.553.08-1.218.115-4.448-1.432-3.231-1.548-5.278-5.273-5.444-5.547-.167-.274-1.357-2.36-1.357-4.493 0-2.134 1.131-3.18 1.534-3.618.404-.437.881-.437 1.166-.437.284 0 .553 0 .793.008.26.008.61-.1.934.703.324.805 1.112 2.778 1.21 2.986.1.207.162.45.032.73-.13.28-.196.45-.392.7-.196.25-.41.558-.584.747-.196.19-.4.4-.196.75.196.35.874 1.44 1.872 2.334 1 .893 1.737 1.16 2.026 1.293.26.13.413.107.564-.065.15-.172.648-.796.822-1.064.172-.267.345-.225.584-.134.238.092 1.54.726 1.805.858.266.133.443.2.51.317.065.116.065.67-.195 1.398z" />
    </svg>
            Chat on WhatsApp
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}