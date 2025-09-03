import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface DivineCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'floating' | 'neon';
}

const DivineCard = React.forwardRef<HTMLDivElement, DivineCardProps>(
  ({ className, variant = 'floating', children, ...props }, ref) => {
    const baseStyle = "rounded-xl overflow-hidden relative";
    
    const variants = {
      floating: "glass-card shadow-xl",
      neon: "bg-gradient-to-br from-black/50 to-black/80 border border-primary/30 shadow-lg shadow-primary/20"
    };

    return (
      <motion.div 
        ref={ref}
        className={cn(baseStyle, variants[variant], className)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -5 }}
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative z-10">{children}</div>
      </motion.div>
    );
  }
);
DivineCard.displayName = "DivineCard";

export { DivineCard };
