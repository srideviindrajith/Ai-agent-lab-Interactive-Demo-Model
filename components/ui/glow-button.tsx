"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  type?: "button" | "submit";
}

export function GlowButton({
  children,
  className = "",
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  type = "button",
}: GlowButtonProps) {
  const baseStyles = "rounded font-space font-medium transition-all duration-300 inline-flex items-center justify-center tracking-wider";

  const variants = {
    primary:
      "bg-gradient-to-r from-cyber-cyan to-cyber-violet text-cyber-black hover:opacity-90 shadow-[0_0_15px_rgba(0,229,255,0.3)] hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] disabled:from-cyber-graphite disabled:to-cyber-black disabled:text-cyber-silver/40",
    secondary:
      "border border-cyber-violet/40 text-cyber-violet hover:bg-cyber-violet/10 shadow-[0_0_10px_rgba(139,92,246,0.15)]",
    outline:
      "border border-cyber-cyan/40 text-cyber-cyan hover:bg-cyber-cyan/10 shadow-[0_0_10px_rgba(0,229,255,0.15)]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      {children}
    </motion.button>
  );
}
