"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className = "", hover = true, glow = false }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : undefined}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`glass rounded-2xl ${hover ? "hover-glow-cyan cursor-pointer" : ""} ${glow ? "glow-cyan" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
