"use client"

import { useState } from "react"
import { Send, MapPin, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = {
  "Shop": ["New Arrivals", "Best Sellers", "Sale", "Gift Cards", "All Products"],
  "Company": ["About Us", "Careers", "Press", "Sustainability", "Investors"],
  "Support": ["Help Center", "Shipping & Returns", "Size Guide", "Track Order", "Contact Us"],
  "Legal": ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"],
}

const socialLinks = [
  { name: "X", icon: "𝕏" },
  { name: "Instagram", icon: "IG" },
  { name: "Facebook", icon: "FB" },
  { name: "YouTube", icon: "YT" },
]

export function SiteFooter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-navy text-navy-foreground">
      {/* Newsletter */}
      <div className="border-b border-navy-light/30">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="max-w-md">
              <h3 className="font-serif text-2xl font-bold">Stay in the Loop</h3>
              <p className="mt-2 text-sm text-navy-foreground/60">
                Subscribe for exclusive deals, new arrivals, and insider-only discounts.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-full border border-navy-light bg-navy-light/30 px-5 py-3 text-sm text-navy-foreground placeholder:text-navy-foreground/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                required
              />
              <Button
                type="submit"
                className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
              >
                {subscribed ? "Subscribed!" : <><Send className="mr-1.5 h-4 w-4" />Subscribe</>}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Links grid */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h2 className="font-serif text-2xl font-bold tracking-wider">
              LUX<span className="text-gold">E</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-foreground/50">
              Curating premium products for the modern lifestyle since 2020.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-xs text-navy-foreground/50">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                <span>+1 (800) 555-LUXE</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" />
                <span>hello@luxe.store</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-foreground/40">
                {title}
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-navy-foreground/60 transition-colors hover:text-gold"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-light/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
          <p className="text-xs text-navy-foreground/40">
            2026 LUXE. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-navy-light/30 text-xs font-semibold text-navy-foreground/50 transition-all hover:border-gold hover:text-gold"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
