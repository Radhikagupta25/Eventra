import { motion } from "framer-motion";
import { cn } from "../lib/cn";

const VARIANTS = {
  primary:
    "bg-plum text-ivory hover:bg-plum-dark shadow-soft",
  secondary:
    "bg-transparent text-plum border border-plum/30 hover:border-plum hover:bg-plum/5",
  soft: "bg-rose-light text-plum hover:bg-rose-light/70",
  ghost: "bg-transparent text-plum hover:bg-plum/5",
  danger: "bg-transparent text-[#B5495B] border border-[#B5495B]/30 hover:bg-[#B5495B]/5",
};

const SIZES = {
  sm: "text-sm px-4 py-2 rounded-full",
  md: "text-sm px-6 py-3 rounded-full",
  lg: "text-base px-8 py-4 rounded-full",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  className,
  as: As = "button",
  ...props
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className="inline-block"
    >
      <As
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200",
          VARIANTS[variant],
          SIZES[size],
          className
        )}
        {...props}
      >
        {Icon && iconPosition === "left" && <Icon size={16} />}
        {children}
        {Icon && iconPosition === "right" && <Icon size={16} />}
      </As>
    </motion.div>
  );
}
