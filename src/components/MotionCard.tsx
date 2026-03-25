import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MotionCardProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

export function MotionCard({ children, index = 0, className = "" }: MotionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className={`obsidian-card p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
