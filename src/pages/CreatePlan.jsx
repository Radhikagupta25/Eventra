import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import PageTransition from "../components/PageTransition";
import FlowerDecoration from "../components/FlowerDecoration";
import EventImage from "../components/EventImage";
import FriendSelector from "../components/FriendSelector";
import PlanSummary from "../components/PlanSummary";
import Button from "../components/Button";
import { getEventById } from "../data/dummyData";
import { formatINR, formatDateLong } from "../lib/format";
import { usePlans } from "../hooks/usePlans";
import { useToast } from "../hooks/useToast";
import { cn } from "../lib/cn";

const SPLIT_METHODS = ["equal", "by-person", "custom"];

export default function CreatePlan() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { createPlan } = usePlans();
  const { showToast } = useToast();
  const event = getEventById(eventId);

  const [selectedFriends, setSelectedFriends] = useState(["u-priya", "u-arjun"]);
  const [groupName, setGroupName] = useState(event ? `${event.title.split(" — ")[0]} Squad` : "");
  const [ticketQty, setTicketQty] = useState(4);
  const [splitMethod, setSplitMethod] = useState("equal");
  const [extraExpenses, setExtraExpenses] = useState([{ id: "cab", name: "Cab", amount: 720, payer: "u-you" }]);

  if (!event) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="font-display text-3xl text-plum">Event not found</h1>
        </div>
      </PageTransition>
    );
  }

  const toggleFriend = (id) => {
    setSelectedFriends((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const addExpense = () => {
    setExtraExpenses((prev) => [
      ...prev,
      { id: `exp-${Date.now()}`, name: "", amount: 0, payer: "u-you" },
    ]);
  };

  const updateExpense = (id, field, value) => {
    setExtraExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const removeExpense = (id) => {
    setExtraExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const peopleCount = selectedFriends.length + 1; // + you
  const ticketTotal = event.tickets[0].price * ticketQty;
  const extrasTotal = extraExpenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const total = ticketTotal + extrasTotal;

  const handleCreate = () => {
    const participantIds = ["u-you", ...selectedFriends];
    const planId = `plan-${event.id}-${Date.now()}`;
    createPlan({
      id: planId,
      eventId: event.id,
      name: groupName || `${event.title} Plan`,
      createdAt: new Date().toISOString(),
      members: participantIds.map((id, i) => ({
        userId: id,
        status: id === "u-you" ? "confirmed" : i % 2 === 0 ? "confirmed" : "pending",
      })),
      itinerary: [
        { id: "it-1", time: event.time, label: event.title, note: `At ${event.venue}` },
      ],
      expenses: [
        {
          id: "exp-tickets",
          name: "Tickets",
          amount: ticketTotal,
          paidBy: "u-you",
          split: splitMethod,
          participants: participantIds,
          settled: false,
        },
        ...extraExpenses
          .filter((e) => e.name)
          .map((e) => ({
            id: e.id,
            name: e.name,
            amount: Number(e.amount) || 0,
            paidBy: e.payer,
            split: splitMethod,
            participants: participantIds,
            settled: false,
          })),
      ],
      notes: [{ id: "n-1", text: "Plan created.", at: new Date().toISOString(), system: true }],
    });
    showToast("Plan created");
    navigate(`/plans/${planId}`);
  };

  return (
    <PageTransition>
      <section className="relative mx-auto max-w-5xl px-6 py-14 lg:px-10">
        <FlowerDecoration variant="five-petal" size={56} className="absolute right-4 top-6 hidden lg:block" duration={11} />
        <div className="mb-10 text-center">
          <h1 className="font-display text-4xl text-plum">Make it a plan.</h1>
          <p className="mt-2 text-muted">Who's coming?</p>
        </div>

        {/* Event preview */}
        <div className="mb-10 flex items-center gap-4 rounded-xl2 bg-white/70 p-4 shadow-card">
          <EventImage src={event.image} alt={event.title} className="h-20 w-20 shrink-0" />
          <div>
            <p className="font-display text-lg text-plum">{event.title}</p>
            <p className="text-sm text-muted">
              {formatDateLong(event.date)} · {event.venue}, {event.city}
            </p>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-10">
            {/* Friend selection */}
            <div>
              <h2 className="mb-4 font-display text-xl text-plum">Invite friends</h2>
              <FriendSelector selectedIds={selectedFriends} onToggle={toggleFriend} />
            </div>

            {/* Group name */}
            <div>
              <label className="mb-2 block font-display text-xl text-plum">Group name</label>
              <input
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="w-full rounded-xl2 border border-plum/15 bg-white/70 px-4 py-3 text-sm text-ink outline-none focus-visible:border-plum"
              />
            </div>

            {/* Expense setup */}
            <div>
              <h2 className="mb-4 font-display text-xl text-plum">Expense setup</h2>
              <div className="rounded-xl2 border border-plum/10 bg-white/60 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Ticket price</span>
                  <span className="font-medium text-ink">{formatINR(event.tickets[0].price)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-muted">Number attending</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setTicketQty((q) => Math.max(1, q - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-plum/20 text-plum hover:bg-plum/5"
                    >
                      –
                    </button>
                    <span className="w-4 text-center">{ticketQty}</span>
                    <button
                      onClick={() => setTicketQty((q) => q + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-plum/20 text-plum hover:bg-plum/5"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-plum/10 pt-3 text-sm font-semibold">
                  <span className="text-ink">Ticket total</span>
                  <span className="text-plum">{formatINR(ticketTotal)}</span>
                </div>
              </div>
            </div>

            {/* Optional expenses */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl text-plum">Optional expenses</h2>
                <button onClick={addExpense} className="flex items-center gap-1 text-sm font-medium text-plum hover:underline">
                  <Plus size={14} /> Add expense
                </button>
              </div>
              <div className="flex flex-col gap-3">
                <AnimatePresence>
                  {extraExpenses.map((exp) => (
                    <motion.div
                      key={exp.id}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-center gap-2 rounded-xl2 border border-plum/10 bg-white/60 p-3"
                    >
                      <input
                        placeholder="e.g. Dinner, Parking"
                        value={exp.name}
                        onChange={(e) => updateExpense(exp.id, "name", e.target.value)}
                        className="flex-1 rounded-lg bg-transparent px-2 py-1.5 text-sm text-ink outline-none"
                      />
                      <input
                        type="number"
                        value={exp.amount}
                        onChange={(e) => updateExpense(exp.id, "amount", e.target.value)}
                        className="w-24 rounded-lg bg-plum/5 px-2 py-1.5 text-right text-sm text-ink outline-none"
                      />
                      <button
                        onClick={() => removeExpense(exp.id)}
                        className="rounded-full p-1.5 text-muted hover:bg-[#B5495B]/10 hover:text-[#B5495B]"
                        aria-label="Remove expense"
                      >
                        <Trash2 size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Split method */}
            <div>
              <h2 className="mb-4 font-display text-xl text-plum">Split method</h2>
              <div className="flex gap-2">
                {SPLIT_METHODS.map((m) => (
                  <button
                    key={m}
                    onClick={() => setSplitMethod(m)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors",
                      splitMethod === m ? "bg-plum text-ivory" : "bg-white/70 text-plum hover:bg-rose-light/50"
                    )}
                  >
                    {m.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live summary sidebar */}
          <aside className="h-fit rounded-xl2 border border-plum/10 bg-white/70 p-6 shadow-card lg:sticky lg:top-24">
            <PlanSummary total={total} peopleCount={peopleCount} />
            <Button className="mt-6 w-full" size="lg" onClick={handleCreate}>
              Create Plan
            </Button>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}
