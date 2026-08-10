import { motion } from "framer-motion";
import { formatINR } from "../lib/format";

export default function PlanSummary({ total, peopleCount, className }) {
  const perPerson = peopleCount > 0 ? Math.round(total / peopleCount) : 0;

  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-wide text-rose">Live summary</p>
      <motion.p
        key={total}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-2 font-display text-4xl text-plum"
      >
        {formatINR(total)}
      </motion.p>
      <p className="mt-1 text-sm text-muted">total</p>

      <div className="mt-5 flex items-center justify-between border-t border-plum/10 pt-4">
        <div>
          <p className="text-sm text-muted">People</p>
          <p className="font-display text-xl text-plum">{peopleCount}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted">Per person</p>
          <motion.p
            key={perPerson}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="font-display text-xl text-plum"
          >
            {formatINR(perPerson)}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
