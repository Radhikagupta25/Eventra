import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { FRIENDS } from "../data/dummyData";
import { cn } from "../lib/cn";

export default function FriendSelector({ selectedIds = [], onToggle }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {FRIENDS.map((friend) => {
        const selected = selectedIds.includes(friend.id);
        return (
          <motion.button
            key={friend.id}
            onClick={() => onToggle(friend.id)}
            whileTap={{ scale: 0.96 }}
            className={cn(
              "flex items-center gap-3 rounded-xl2 border px-4 py-3 text-left transition-colors duration-200",
              selected ? "border-plum bg-plum/5" : "border-plum/10 bg-white/60 hover:border-plum/25"
            )}
          >
            <span
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm text-ivory"
              style={{ backgroundColor: friend.color }}
            >
              {friend.avatar}
              {selected && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-success ring-2 ring-ivory"
                >
                  <Check size={10} className="text-ivory" strokeWidth={3} />
                </motion.span>
              )}
            </span>
            <span className="text-sm font-medium text-ink">{friend.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
