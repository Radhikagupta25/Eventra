import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";

export default function TimelineItem({ item, index, isLast, onEdit, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex gap-5 pb-9 last:pb-0"
    >
      <div className="flex flex-col items-center">
        <span className="flex h-3 w-3 shrink-0 rounded-full bg-plum ring-4 ring-rose-light" />
        {!isLast && <span className="mt-1 w-px flex-1 bg-plum/15" />}
      </div>

      <div className="flex-1 pt-[-2px]">
        <p className="text-xs font-semibold uppercase tracking-wide text-rose">{item.time}</p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-lg text-plum">{item.label}</p>
            {item.note && <p className="mt-0.5 text-sm text-muted">{item.note}</p>}
          </div>
          {(onEdit || onDelete) && (
            <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              {onEdit && (
                <button
                  onClick={() => onEdit(item.id)}
                  className="rounded-full p-1.5 text-muted hover:bg-plum/10 hover:text-plum"
                  aria-label="Edit activity"
                >
                  <Pencil size={13} />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(item.id)}
                  className="rounded-full p-1.5 text-muted hover:bg-[#B5495B]/10 hover:text-[#B5495B]"
                  aria-label="Delete activity"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
