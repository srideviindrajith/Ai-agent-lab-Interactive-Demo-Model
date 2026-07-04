"use client";

import Link from "next/link";
import { Terminal, Instagram, Mail, ArrowRight } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/agents", label: "AI Playground" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

const agentLinks = [
  { href: "/agents#lead-generation", label: "Lead Generation" },
  { href: "/agents#content-generator", label: "Content Generator" },
  { href: "/agents#sales-closing", label: "Sales Closing" },
  { href: "/agents#customer-support", label: "Customer Support" },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-cyber-cyan/10 bg-cyber-black">
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative flex items-center justify-center w-8 h-8 rounded border border-cyber-cyan/20 bg-cyber-black">
                <Terminal className="w-4.5 h-4.5 text-cyber-cyan" />
              </div>
              <span className="font-space text-lg font-bold text-white tracking-wide">
                NEXUS <span className="text-cyber-cyan font-light">// AGENTS</span>
              </span>
            </Link>
            <p className="text-cyber-silver/60 text-sm leading-relaxed max-w-xs">
              Futuristic, high-performance live AI agent orchestration workstation for business operations.
            </p>
          </div>

          <div>
            <h4 className="text-white font-space font-semibold tracking-wider text-sm mb-4">SYSTEM</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cyber-silver/60 hover:text-cyber-cyan transition-colors text-sm flex items-center gap-1 group font-space"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-cyber-cyan" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-space font-semibold tracking-wider text-sm mb-4">MODULES</h4>
            <ul className="space-y-3">
              {agentLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cyber-silver/60 hover:text-cyber-cyan transition-colors text-sm flex items-center gap-1 group font-space"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-cyber-cyan" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-space font-semibold tracking-wider text-sm mb-4">COMMS</h4>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded border border-white/5 glass flex items-center justify-center text-cyber-silver/60 hover:text-cyber-cyan hover:border-cyber-cyan/30 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@nexusagents.io"
                className="w-9 h-9 rounded border border-white/5 glass flex items-center justify-center text-cyber-silver/60 hover:text-cyber-cyan hover:border-cyber-cyan/30 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <p className="text-cyber-silver/50 font-space text-xs mt-4">
              SECURE LINK // contact@nexusagents.io
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cyber-silver/40 text-xs font-space">
            &copy; 2026 NEXUS AGENT_LAB. OPERATIONAL STATUS: NOMINAL.
          </p>
          <div className="flex gap-6 font-space text-xs">
            <Link href="#" className="text-cyber-silver/40 hover:text-cyber-silver/70 transition-colors">
              PRIVACY POLICY
            </Link>
            <Link href="#" className="text-cyber-silver/40 hover:text-cyber-silver/70 transition-colors">
              TERMS OF SERVICE
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
