"use client"

import Image from "next/image"
import { Mail, Facebook, Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="relative h-12 w-16 mb-3">
              <Image src="/logo-proptibaank.jpg" alt="ProptiBaank Logo" fill className="object-contain" />
            </div>
            <p className="text-sm opacity-90">ProptiBaank - Real Estate Made Simple</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Land Investment
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Logistics
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Hire Purchase
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get In Touch</h4>
            <a
              href="mailto:info@proptibaank.com"
              className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 transition mb-3"
            >
              <Mail className="h-4 w-4" />
              info@proptibaank.com
            </a>
            <a
              href="https://wa.me/2347035515672"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 transition mb-3"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp: +234 703 551 5672
            </a>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition">
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/2347035515672"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-75">
          <p>© 2025 ProptiBaank. All rights reserved.</p>
          <p className="mt-2">Powered by ProptiBaank — Real Estate Made Simple</p>
        </div>
      </div>
    </footer>
  )
}
