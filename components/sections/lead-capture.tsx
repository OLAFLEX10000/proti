"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function LeadCapture() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    investmentType: "Land",
    budget: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Here you would typically send data to your backend/CRM
    alert("Thank you! We will contact you shortly.")
    setFormData({ fullName: "", email: "", whatsapp: "", investmentType: "Land", budget: "" })
  }

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-2xl mx-auto px-4 md:px-6">
        <Card className="border-primary/30">
          <CardHeader className="bg-secondary">
            <CardTitle className="text-3xl text-center text-balance">Get Started Today</CardTitle>
            <p className="text-center text-muted-foreground mt-2">
              Share your details and get instant information about our investment opportunities
            </p>
          </CardHeader>

          <CardContent className="pt-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">WhatsApp Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+234 80X XXX XXXX"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Investment Type</label>
                <select
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  value={formData.investmentType}
                  onChange={(e) => setFormData({ ...formData, investmentType: e.target.value })}
                >
                  <option>Land Acquisition</option>
                  <option>Tricycle Logistics</option>
                  <option>Hire Purchase</option>
                  <option>Realtor Signup</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Budget Range</label>
                <select
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                >
                  <option value="">Select your budget</option>
                  <option>₦500K - ₦1M</option>
                  <option>₦1M - ₦5M</option>
                  <option>₦5M - ₦10M</option>
                  <option>₦10M+</option>
                </select>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 text-lg font-semibold"
              >
                Submit & Get Instant Information
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                We respect your privacy. Your information is secure and will only be used to contact you about
                investment opportunities.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
