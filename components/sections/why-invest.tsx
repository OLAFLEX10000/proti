"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const reasons = [
  {
    title: "Transparent Pricing",
    description: "Clear, competitive rates with no hidden charges backed by market research.",
  },
  {
    title: "Verified Titles",
    description: "Every property undergoes rigorous verification for your security.",
  },
  {
    title: "Flexible Payment",
    description: "Customized payment plans tailored to your financial situation.",
  },
  {
    title: "CRM-Backed Support",
    description: "Structured communication and tracking of your investments.",
  },
  {
    title: "Fast Response",
    description: "Quick turnaround on inquiries with dedicated customer support.",
  },
  {
    title: "Complete Documentation",
    description: "Comprehensive paperwork and legal compliance for peace of mind.",
  },
]

export function WhyInvest() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance">Why Invest With ProptiBaank?</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          We combine expertise, transparency, and customer focus to make real estate investment accessible
        </p>

        <div className="grid md:grid-cols-3 gap-6" id="why-invest">
          {reasons.map((reason, idx) => (
            <Card key={idx} className="border-border">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">{reason.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
