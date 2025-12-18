"use client"

import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Truck, ShoppingCart, TrendingUp, ArrowRight } from "lucide-react"
import { motion, Variants } from "framer-motion"

const products = [
  {
    icon: Building2,
    title: "Land Acquisition",
    description: "Invest in verified land across Lagos & Ogun",
    features: ["Multiple locations", "Verified titles", "Flexible payment"],
    roi: "15-20% ROI",
    cta: "Start Land Investment",
  },
  {
    icon: TrendingUp,
    title: "Fixed-Term Investment",
    description: "Invest ₦500K or ₦1M, earn 3% monthly for 3 months",
    features: ["₦500,000 minimum", "₦1,000,000 option", "Returns after 3 months"],
    roi: "9% Total Return",
    cta: "Start Fixed Investment",
    highlight: true,
  },
  {
    icon: Truck,
    title: "Tricycle Logistics",
    description: "Steady returns from managed logistics operations",
    features: ["9% after 3 months", "Flexible entry", "Managed ops"],
    roi: "9% ROI",
    cta: "Invest in Logistics",
  },
  {
    icon: ShoppingCart,
    title: "Hire Purchase",
    description: "Asset ownership through monthly payments",
    features: ["Low entry cost", "Flexible terms", "For traders"],
    roi: "Variable ROI",
    cta: "Get Started",
  },
]

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export function Products(): React.JSX.Element {
  return (
    <section className="py-16 md:py-24 bg-background" id="products">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Investment Products
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Choose the investment vehicle that fits your financial goals
        </motion.p>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {products.map((product, idx) => {
            const Icon = product.icon
            return (
              <motion.div key={idx} variants={cardVariants} whileHover={{ scale: 1.03 }}>
                <Card
                  className={`border-border hover:border-primary/50 transition-colors ${
                    product.highlight ? "ring-2 ring-primary" : ""
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                        {product.roi}
                      </div>
                    </div>
                    {product.highlight && (
                      <div className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-semibold w-fit mb-2">
                        Featured
                      </div>
                    )}
                    <CardTitle className="text-xl">{product.title}</CardTitle>
                    <CardDescription>{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-2">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      {product.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
