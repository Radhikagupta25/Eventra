import { motion } from "framer-motion";
import FlowerDecoration from "./FlowerDecoration";
import Button from "./Button";

export default function EmptyState({ title, subtitle, actionLabel, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative flex flex-col items-center gap-4 rounded-xl2 border border-dashed border-plum/15 bg-white/40 px-6 py-20 text-center"
    >
      <FlowerDecoration variant="scattered" size={72} className="absolute left-6 top-6 hidden sm:block" duration={12} />
      <FlowerDecoration variant="leaf" size={56} className="absolute bottom-6 right-8 hidden sm:block" duration={9} delay={1} />
      <h3 className="font-display text-2xl text-plum">{title}</h3>
      {subtitle && <p className="max-w-sm text-sm text-muted">{subtitle}</p>}
      {actionLabel && (
        <Button onClick={onAction} variant="primary" className="mt-2">
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}
