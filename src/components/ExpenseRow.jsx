import { motion } from "framer-motion";
import { Check, Pencil, Trash2 } from "lucide-react";
import { getFriendById } from "../data/dummyData";
import { formatINR } from "../lib/format";
import { cn } from "../lib/cn";

export default function ExpenseRow({ expense, payerName, onEdit, onDelete, onMarkPaid }) {
  const payer = expense.paidBy === "u-you" ? "You" : getFriendById(expense.paidBy)?.name || payerName;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex items-center justify-between gap-4 rounded-xl2 border px-5 py-4",
        expense.settled ? "border-success/20 bg-success/5" : "border-plum/10 bg-white/60"
      )}
    >
      <div className="min-w-0">
        <p className="truncate font-medium text-ink">{expense.name}</p>
        <p className="text-xs text-muted">
          Paid by {payer} · split {expense.split} among {expense.participants?.length ?? 0}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <motion.span
          key={expense.amount}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-semibold text-plum"
        >
          {formatINR(expense.amount)}
        </motion.span>

        {expense.settled ? (
          <span className="flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-xs font-medium text-success">
            <Check size={12} /> Settled
          </span>
        ) : (
          <>
            {onMarkPaid && (
              <button
                onClick={() => onMarkPaid(expense.id)}
                className="rounded-full p-1.5 text-muted transition-colors hover:bg-success/10 hover:text-success"
                aria-label="Mark paid"
              >
                <Check size={15} />
              </button>
            )}
            {onEdit && (
              <button
                onClick={() => onEdit(expense.id)}
                className="rounded-full p-1.5 text-muted transition-colors hover:bg-plum/10 hover:text-plum"
                aria-label="Edit expense"
              >
                <Pencil size={14} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(expense.id)}
                className="rounded-full p-1.5 text-muted transition-colors hover:bg-[#B5495B]/10 hover:text-[#B5495B]"
                aria-label="Delete expense"
              >
                <Trash2 size={14} />
              </button>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}
