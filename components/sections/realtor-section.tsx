"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, TrendingUp, Headphones } from "lucide-react"

const benefits = [
  { icon: TrendingUp, title: "High Commissions", description: "Competitive rates on every successful sale" },
  { icon: Users, title: "Verified Listings", description: "Access to our entire property portfolio" },
  { icon: Headphones, title: "Daily Support", description: "Dedicated team to help you succeed" },
]

export function RealtorSection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Are you a Realtor? Join Us and Earn Big.
            </h2>
            <p className="text-lg mb-8 opacity-95">
              Partner with ProptiBaank and gain access to verified listings, high commissions, and daily support. We're
              expanding across Lagos & Ogun and need experienced realtors.
            </p>
            <Button size="lg" className="bg-white text-primary hover:bg-secondary">
              Join as Realtor
            </Button>
          </div>

          <div className="grid gap-4">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <Card key={idx} className="bg-primary/10 border-primary/20">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <Icon className="h-6 w-6 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold mb-1">{benefit.title}</h3>
                        <p className="text-sm opacity-90">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
