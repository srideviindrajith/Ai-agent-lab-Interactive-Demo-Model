"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/agents", label: "AI Playground" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? "glass-strong border-cyber-cyan/15 py-3 shadow-glow-cyan" 
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg border border-cyber-cyan/30 bg-cyber-black/80">
            <Terminal className="w-5 h-5 text-cyber-cyan group-hover:rotate-6 transition-transform" />
            <div className="absolute inset-0 blur-md bg-cyber-cyan/20 rounded-lg -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-space text-lg font-bold tracking-wider text-white group-hover:text-cyber-cyan transition-colors">
            NEXUS <span className="text-cyber-cyan/50">//</span> <span className="text-cyber-cyan font-light">AGENT_LAB</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-cyber-silver/70 hover:text-cyber-cyan transition-colors text-sm font-medium tracking-wide relative group py-1 font-space"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyber-cyan group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/agents"
            className="px-5 py-2 rounded border border-cyber-cyan/30 text-cyber-cyan font-space text-sm hover:bg-cyber-cyan/10 transition-all duration-300 glow-cyan-sm hover:shadow-cyan"
          >
            LAUNCH WORKSPACE
          </Link>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white p-2 border border-white/10 rounded-lg bg-cyber-black"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5 text-cyber-cyan" /> : <Menu className="w-5 h-5 text-cyber-silver" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden glass-strong mt-2 mx-4 rounded-xl p-5 border border-cyber-cyan/10"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-cyber-silver/80 hover:text-cyber-cyan transition-colors text-base font-space font-medium py-2 border-b border-white/5"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/agents"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 px-5 py-3 rounded border border-cyber-cyan/30 text-cyber-cyan font-space text-center text-sm bg-cyber-cyan/5 hover:bg-cyber-cyan/10 transition-all"
            >
              LAUNCH WORKSPACE
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
