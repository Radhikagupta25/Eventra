import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { cn } from "../lib/cn";

export default function CategoryButton({ label, icon, active, onClick, className }) {
  const Icon = Icons[icon] || Icons.Sparkles;
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "flex flex-col items-center gap-2.5 rounded-xl2 border px-5 py-5 text-sm font-medium transition-colors duration-200",
        active
          ? "border-plum bg-plum text-ivory shadow-soft"
          : "border-plum/10 bg-white/60 text-plum hover:border-plum/30",
        className
      )}
    >
      <span
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full",
          active ? "bg-ivory/15" : "bg-rose-light/60"
        )}
      >
        <Icon size={18} className={active ? "text-ivory" : "text-plum"} />
      </span>
      {label}
    </motion.button>
  );
}
