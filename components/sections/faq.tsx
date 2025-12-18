"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "What is Excision?",
    answer:
      "Excision is a government document that formally converts government land to private ownership. It is a legitimate title recognized by Nigerian law.",
  },
  {
    question: "What is a Survey Plan?",
    answer:
      "A Survey Plan is a technical document showing the boundaries and dimensions of a property. It is prepared by licensed surveyors and is required for title registration.",
  },
  {
    question: "What documents will I receive?",
    answer:
      "You will receive the land title (Excision, Survey, or C of O), receipts, payment confirmation, and a comprehensive investment report for your records.",
  },
  {
    question: "How does ROI work?",
    answer:
      "ROI is calculated based on the property appreciation and rental income potential. We provide quarterly reports showing your investment performance.",
  },
  {
    question: "What could stop me from investing?",
    answer:
      "The main requirement is having sufficient capital for your chosen investment package. We work with various budgets and offer flexible payment plans.",
  },
  {
    question: "How does tricycle ROI get paid?",
    answer:
      "Tricycle investment ROI is paid quarterly based on operational profits. Payments are transferred directly to your account after deducting operational costs.",
  },
]

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-border rounded-lg overflow-hidden" id="faq">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary transition-colors"
      >
        <h3 className="font-semibold text-left">{question}</h3>
        <ChevronDown
          className={`h-5 w-5 text-primary flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-6 py-4 bg-secondary border-t border-border">
          <p className="text-muted-foreground leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}

export function FAQ() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance">Frequently Asked Questions</h2>
        <p className="text-center text-muted-foreground mb-12">
          Find answers to common questions about investing with ProptiBaank
        </p>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  )
}
