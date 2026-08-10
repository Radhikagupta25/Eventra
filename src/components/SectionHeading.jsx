import { motion } from "framer-motion";
import { cn } from "../lib/cn";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  action,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        (action || align === "left") && "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {eyebrow && (
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-rose">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-3xl font-medium leading-tight text-plum sm:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-2 max-w-xl text-muted">{subtitle}</p>}
      </motion.div>
      {action && <div>{action}</div>}
    </div>
  );
}
