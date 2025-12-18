"use client"

import React from "react"
import { motion, Variants } from "framer-motion"

export function About(): React.JSX.Element {
  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  }

  return (
    <section className="py-16 md:py-24 bg-secondary">
      <motion.div
        className="max-w-4xl mx-auto px-4 md:px-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-8 text-center text-balance"
          variants={fadeUp}
        >
          About ProptiBaank
        </motion.h2>

        <motion.div className="space-y-4 text-center text-muted-foreground text-lg leading-relaxed" variants={containerVariants}>
          <motion.p variants={fadeUp}>
            ProptiBaank simplifies real estate and investment opportunities for individuals across Lagos and Ogun State.
            We combine market research, structured CRM systems, and competitive pricing to bring transparency to
            property investment.
          </motion.p>
          <motion.p variants={fadeUp}>
            Our mission is to help everyday Nigerians invest safely, access verified property titles, and grow wealth
            through flexible, well-managed investment vehicles.
          </motion.p>

          <motion.div className="pt-4 flex flex-col sm:flex-row gap-6 justify-center text-foreground font-semibold" variants={containerVariants}>
            <motion.div className="text-center" variants={fadeUp}>
              <div className="text-2xl text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Properties Listed</div>
            </motion.div>
            <motion.div className="text-center" variants={fadeUp}>
              <div className="text-2xl text-primary">2000+</div>
              <div className="text-sm text-muted-foreground">Active Investors</div>
            </motion.div>
            <motion.div className="text-center" variants={fadeUp}>
              <div className="text-2xl text-primary">₦5B+</div>
              <div className="text-sm text-muted-foreground">Portfolio Value</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
