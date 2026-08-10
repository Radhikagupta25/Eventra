import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import PageTransition from "../components/PageTransition";
import FlowerDecoration from "../components/FlowerDecoration";
import ExpenseRow from "../components/ExpenseRow";
import Button from "../components/Button";
import Modal from "../components/Modal";
import { getEventById, getFriendById } from "../data/dummyData";
import { formatINR } from "../lib/format";
import { usePlans } from "../hooks/usePlans";
import { useToast } from "../hooks/useToast";
import { computeSettlement } from "../lib/settlement";
import { cn } from "../lib/cn";

function nameFor(userId) {
  if (userId === "u-you") return "You";
  return getFriendById(userId)?.name || userId;
}

export default function PlanExpenses() {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { getPlan, updatePlan } = usePlans();
  const { showToast } = useToast();
  const plan = getPlan(planId);
  const event = plan ? getEventById(plan.eventId) : null;

  const [addOpen, setAddOpen] = useState(false);
  const [splitType, setSplitType] = useState("equal");
  const [form, setForm] = useState({ name: "", amount: "", paidBy: "u-you" });
  const [successOpen, setSuccessOpen] = useState(false);

  const settlement = useMemo(() => (plan ? computeSettlement(plan.expenses) : null), [plan]);

  if (!plan || !event) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="font-display text-3xl text-plum">Plan not found</h1>
        </div>
      </PageTransition>
    );
  }

  const memberIds = plan.members.map((m) => m.userId);
  const total = plan.expenses.reduce((s, e) => s + e.amount, 0);
  const paid = plan.expenses.filter((e) => e.settled).reduce((s, e) => s + e.amount, 0);
  const outstanding = total - paid;

  const handleDelete = (id) => {
    updatePlan(plan.id, (p) => ({ expenses: p.expenses.filter((e) => e.id !== id) }));
  };

  const handleMarkPaid = (id) => {
    updatePlan(plan.id, (p) => ({
      expenses: p.expenses.map((e) => (e.id === id ? { ...e, settled: true } : e)),
    }));
  };

  const handleAddExpense = () => {
    if (!form.name || !form.amount) return;
    updatePlan(plan.id, (p) => ({
      expenses: [
        ...p.expenses,
        {
          id: `exp-${Date.now()}`,
          name: form.name,
          amount: Number(form.amount),
          paidBy: form.paidBy,
          split: splitType,
          participants: memberIds,
          settled: false,
        },
      ],
    }));
    setForm({ name: "", amount: "", paidBy: "u-you" });
    setAddOpen(false);
    showToast("Expense added");
  };

  const handleMarkAllSettled = () => {
    updatePlan(plan.id, (p) => ({
      expenses: p.expenses.map((e) => ({ ...e, settled: true })),
    }));
    setSuccessOpen(true);
  };

  const rawCount = settlement.rawPairCount;
  const simplifiedCount = settlement.transactions.length;

  return (
    <PageTransition>
      <section className="relative mx-auto max-w-4xl px-6 py-14 lg:px-10">
        <FlowerDecoration variant="stem" size={80} className="absolute -right-2 top-10 hidden lg:block" duration={12} />

        <div className="mb-10 text-center">
          <h1 className="font-display text-4xl text-plum">Let's settle up.</h1>
          <p className="mt-2 text-muted">Everyone pays their fair share. Eventra handles the math.</p>
        </div>

        {/* Summary */}
        <div className="mb-8 grid grid-cols-3 gap-4 rounded-xl2 bg-white/70 p-6 shadow-card text-center">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted">Total spent</p>
            <p className="mt-1 font-display text-2xl text-plum">{formatINR(total)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted">Total paid</p>
            <p className="mt-1 font-display text-2xl text-success">{formatINR(paid)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted">Outstanding</p>
            <p className="mt-1 font-display text-2xl text-rose">{formatINR(outstanding)}</p>
          </div>
        </div>

        {/* Expense list */}
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl text-plum">Expenses</h2>
            <button onClick={() => setAddOpen(true)} className="flex items-center gap-1 text-sm font-medium text-plum hover:underline">
              <Plus size={14} /> Add expense
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <AnimatePresence initial={false}>
              {plan.expenses.map((exp) => (
                <ExpenseRow
                  key={exp.id}
                  expense={exp}
                  onDelete={handleDelete}
                  onMarkPaid={handleMarkPaid}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Settlement optimization */}
        {simplifiedCount > 0 && (
          <div className="mb-8 rounded-xl2 border border-lavender/25 bg-lavender-light/25 p-6">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-plum">Settlement</p>
            {rawCount > simplifiedCount && (
              <p className="mb-4 text-sm text-plum">
                Eventra simplified {rawCount} payments into {simplifiedCount}.
              </p>
            )}
            <div className="flex flex-col gap-2.5">
              {settlement.transactions.map((t, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="text-sm text-ink"
                >
                  <span className="font-medium text-plum">{nameFor(t.from)}</span> → <span className="font-medium text-plum">{nameFor(t.to)}</span>{" "}
                  <span className="font-semibold">{formatINR(t.amount)}</span>
                </motion.p>
              ))}
            </div>
          </div>
        )}

        <Button variant="primary" size="lg" className="w-full" onClick={handleMarkAllSettled}>
          Mark all settled
        </Button>
      </section>

      {/* Add expense modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add an expense">
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g. Parking"
              className="w-full rounded-xl2 border border-plum/15 bg-white px-4 py-2.5 text-sm outline-none focus-visible:border-plum"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Amount</label>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              placeholder="0"
              className="w-full rounded-xl2 border border-plum/15 bg-white px-4 py-2.5 text-sm outline-none focus-visible:border-plum"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Paid by</label>
            <select
              value={form.paidBy}
              onChange={(e) => setForm((f) => ({ ...f, paidBy: e.target.value }))}
              className="w-full rounded-xl2 border border-plum/15 bg-white px-4 py-2.5 text-sm outline-none focus-visible:border-plum"
            >
              {memberIds.map((id) => (
                <option key={id} value={id}>
                  {nameFor(id)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Split</label>
            <div className="flex gap-2">
              {["equal", "custom"].map((s) => (
                <button
                  key={s}
                  onClick={() => setSplitType(s)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium capitalize",
                    splitType === s ? "bg-plum text-ivory" : "bg-plum/5 text-plum"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <Button className="mt-2 w-full" onClick={handleAddExpense}>
            Add expense
          </Button>
        </div>
      </Modal>

      {/* Success modal */}
      <Modal open={successOpen} onClose={() => setSuccessOpen(false)}>
        <div className="py-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-2xl text-success"
          >
            ✓
          </motion.div>
          <p className="mt-5 font-display text-2xl text-plum">Everyone's settled.</p>
          <Button className="mt-6 w-full" onClick={() => { setSuccessOpen(false); navigate(`/plans/${plan.id}`); }}>
            Back to plan
          </Button>
        </div>
      </Modal>
    </PageTransition>
  );
}
