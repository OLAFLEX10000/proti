"use client"

import Image from "next/image"
import { useState } from "react"
import { X, Menu } from "lucide-react"

export function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigation = [
    { name: "Products", href: "#products" },
    { name: "Properties", href: "#properties" },
    { name: "Why Invest", href: "#why-invest" },
    { name: "FAQ", href: "#faq" },
  ]

  return (
    <header className="bg-destructive text-primary-foreground sticky top-0 z-50 border-b border-primary-foreground/10 shadow-2xl">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12">
            <Image src="/logo-proptibaank.jpg" alt="ProptiBaank Logo" fill className="object-contain" priority />
          </div>
          <span className="font-bold text-primary text-lg hidden sm:inline">
            Propti<span className="text-foreground">Baank</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-sm text-secondary-foreground items-center">
          {navigation.map((link) => (
            <a key={link.name} href={link.href} className="hover:opacity-75 transition">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setSidebarOpen(true)} className="text-black text-2xl">
            <Menu />
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-destructive shadow-2xl transform transition-transform duration-300 z-50 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setSidebarOpen(false)} className="text-black text-2xl">
            <X />
          </button>
        </div>
        <nav className="flex flex-col gap-6 mt-8 px-6">
          {navigation.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              className="text-lg text-secondary-foreground hover:text-primary transition"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>

      {/* Overlay when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </header>
  )
}
