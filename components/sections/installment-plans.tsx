"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calculator, CheckCircle2 } from "lucide-react"

const plans = [
  {
    name: "Starter Plan",
    downPayment: "₦50,000",
    duration: "24 months",
    benefits: ["Low entry point", "Flexible payments", "No hidden fees"],
  },
  {
    name: "Standard Plan",
    downPayment: "₦100,000",
    duration: "18 months",
    benefits: ["Shorter duration", "Better rates", "Priority support"],
  },
  {
    name: "Premium Plan",
    downPayment: "₦250,000",
    duration: "12 months",
    benefits: ["Fastest ownership", "Best rates", "VIP support"],
  },
]

export function InstallmentPlans() {
  const [calculator, setCalculator] = useState({
    landPrice: "",
    downPayment: "50000",
    duration: "24",
  })

  const calculateMonthly = () => {
    const price = Number.parseFloat(calculator.landPrice) || 0
    const down = Number.parseFloat(calculator.downPayment) || 0
    const months = Number.parseFloat(calculator.duration) || 1
    const remaining = price - down
    return (remaining / months).toLocaleString("en-NG", { maximumFractionDigits: 0 })
  }

  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance">Land Installment Payment Plans</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Own your land with flexible payment options starting from just ₦50,000
        </p>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Plans */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Available Payment Plans</h3>
            {plans.map((plan, idx) => (
              <Card key={idx} className="border-border hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  <CardDescription>
                    Start with {plan.downPayment} • Pay over {plan.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {plan.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full bg-transparent">
                    Select {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Calculator */}
          <Card className="border-primary/50">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-primary" />
                <CardTitle>Payment Calculator</CardTitle>
              </div>
              <CardDescription>Calculate your monthly installment payments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="landPrice">Land Price (₦)</Label>
                <Input
                  id="landPrice"
                  type="number"
                  placeholder="e.g., 5000000"
                  value={calculator.landPrice}
                  onChange={(e) => setCalculator({ ...calculator, landPrice: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="downPayment">Down Payment (₦)</Label>
                <Input
                  id="downPayment"
                  type="number"
                  placeholder="Minimum 50,000"
                  value={calculator.downPayment}
                  onChange={(e) => setCalculator({ ...calculator, downPayment: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Payment Duration (Months)</Label>
                <select
                  id="duration"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={calculator.duration}
                  onChange={(e) => setCalculator({ ...calculator, duration: e.target.value })}
                >
                  <option value="12">12 months</option>
                  <option value="18">18 months</option>
                  <option value="24">24 months</option>
                  <option value="36">36 months</option>
                </select>
              </div>

              <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground mb-2">Monthly Payment</p>
                <p className="text-3xl font-bold text-primary">₦{calculateMonthly()}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Based on {calculator.duration} monthly installments
                </p>
              </div>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Apply for Installment Plan
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-2">No Hidden Charges</h4>
              <p className="text-sm text-muted-foreground">Transparent pricing with no surprise fees or charges</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-2">Verified Land Titles</h4>
              <p className="text-sm text-muted-foreground">All properties come with verified documentation</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-2">Flexible Terms</h4>
              <p className="text-sm text-muted-foreground">Choose payment plans that fit your budget and timeline</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
