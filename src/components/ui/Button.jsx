"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 font-semibold transition-colors duration-300 rounded-sm";
  
  const variants = {
    primary: "bg-[var(--color-terracotta)] text-[var(--color-cream)] hover:bg-[var(--color-terracotta-dark)]",
    secondary: "bg-[var(--color-charcoal)] text-[var(--color-gold-light)] hover:bg-[var(--color-charcoal-light)]",
    outline: "border-2 border-[var(--color-terracotta)] text-[var(--color-terracotta)] hover:bg-[var(--color-terracotta)] hover:text-[var(--color-cream)]",
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}
