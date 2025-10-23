"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home", icon: "" },
    { href: "/docs/getting-started", label: "Getting Started", icon: "" },
    { href: "/docs/api-reference", label: "API Reference", icon: "" },
    { href: "/docs/examples", label: "Examples", icon: "" },
    { href: "/docs/faq", label: "FAQ", icon: "" },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-card border border-border rounded hover:bg-secondary transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Sidebar */}
      <nav
        className={`fixed md:static left-0 top-0 h-screen w-64 bg-card border-r border-border p-6 overflow-y-auto transition-transform ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"} z-40`}
      >
        <Link href="/" className="flex items-center gap-3 mb-8 group">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:shadow-lg group-hover:shadow-primary/50 transition-all">
            EV
          </div>
          <span className="font-bold text-lg text-foreground">EngageVote</span>
        </Link>

        {/* Navigation Items */}
        <div className="space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
                  active
                    ? "bg-primary text-white shadow-lg shadow-primary/30 border-l-4 border-primary"
                    : "text-foreground hover:bg-secondary hover:text-accent border-l-4 border-transparent"
                }`}
                style={active ? { color: 'var(--color-sidebar-primary-foreground)' } : undefined}
              >
                <span className={`text-xl ${active ? 'text-white' : 'text-foreground'}`}>{item.icon}</span>
                <span className={`${active ? 'text-white' : 'text-foreground'}`}>{item.label}</span>
                {active && <span className={`ml-auto text-lg ${active ? 'text-white' : 'text-foreground'}`}>→</span>}
              </Link>
            )
          })}
        </div>

        {/* Divider */}
        <div className="border-t border-border my-6" />

       
      </nav>

      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 md:hidden z-30" onClick={() => setIsOpen(false)} />}
    </>
  )
}
