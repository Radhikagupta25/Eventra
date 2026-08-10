import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarClock, PlusCircle, Receipt, Share2, UserPlus } from "lucide-react";
import PageTransition from "../components/PageTransition";
import EventImage from "../components/EventImage";
import AvatarGroup from "../components/AvatarGroup";
import TimelineItem from "../components/TimelineItem";
import Button from "../components/Button";
import Modal from "../components/Modal";
import { getEventById, getFriendById, FRIENDS } from "../data/dummyData";
import { formatINR, formatDateLong } from "../lib/format";
import { usePlans } from "../hooks/usePlans";
import { useToast } from "../hooks/useToast";
import { computeSettlement } from "../lib/settlement";
import { cn } from "../lib/cn";

function nameFor(userId) {
  if (userId === "u-you") return "You";
  return getFriendById(userId)?.name || userId;
}

export default function PlanDashboard() {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { getPlan, updatePlan } = usePlans();
  const { showToast } = useToast();
  const plan = getPlan(planId);
  const event = plan ? getEventById(plan.eventId) : null;

  const [inviteOpen, setInviteOpen] = useState(false);
  const [noteText, setNoteText] = useState("");

  const settlement = useMemo(() => (plan ? computeSettlement(plan.expenses) : null), [plan]);

  if (!plan || !event) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="font-display text-3xl text-plum">Plan not found</h1>
          <Button className="mt-6" onClick={() => navigate("/plans")}>
            Back to My Plans
          </Button>
        </div>
      </PageTransition>
    );
  }

  const confirmed = plan.members.filter((m) => m.status === "confirmed").length;
  const total = plan.expenses.reduce((s, e) => s + e.amount, 0);
  const paid = plan.expenses.filter((e) => e.settled).reduce((s, e) => s + e.amount, 0);
  const remaining = total - paid;
  const progress = total > 0 ? Math.round((paid / total) * 100) : 0;

  const notConfirmedFriends = FRIENDS.filter(
    (f) => !plan.members.some((m) => m.userId === f.id)
  );

  const handleInvite = (friendId) => {
    updatePlan(plan.id, (p) => ({
      members: [...p.members, { userId: friendId, status: "pending" }],
      notes: [
        ...p.notes,
        { id: `n-${Date.now()}`, text: `${nameFor(friendId)} was invited to the plan.`, at: new Date().toISOString(), system: true },
      ],
    }));
    showToast(`Invited ${nameFor(friendId)}`);
  };

  const handleAddNote = () => {
    if (!noteText.trim()) return;
    updatePlan(plan.id, (p) => ({
      notes: [...p.notes, { id: `n-${Date.now()}`, text: noteText.trim(), at: new Date().toISOString(), author: "u-you" }],
    }));
    setNoteText("");
  };

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h1 className="font-display text-3xl text-plum sm:text-4xl">{event.title} — Group Plan</h1>
            <p className="mt-1 text-muted">
              {plan.members.length} people · {event.displayDate} · {event.city}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <AvatarGroup
              friendIds={plan.members.filter((m) => m.userId !== "u-you").map((m) => m.userId)}
              statuses={Object.fromEntries(plan.members.map((m) => [m.userId, m.status]))}
              size={34}
            />
            <Button variant="secondary" size="sm" icon={UserPlus} onClick={() => setInviteOpen(true)}>
              Invite
            </Button>
          </div>
        </motion.div>

        {/* Wow moment banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 rounded-xl2 bg-plum px-6 py-5 text-ivory"
        >
          <p className="font-display text-lg">
            {remaining === 0
              ? "You're all set — everything is settled."
              : `You're all set — only ${formatINR(remaining)} remains to be settled.`}
          </p>
          <p className="mt-1 text-sm text-rose-light">
            {confirmed}/{plan.members.length} friends have confirmed.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-12">
            {/* Timeline */}
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-2xl text-plum">Timeline</h2>
                <Link to={`/plans/${plan.id}/itinerary`} className="text-sm font-medium text-plum hover:underline">
                  Edit itinerary →
                </Link>
              </div>
              <div className="rounded-xl2 bg-white/60 p-6">
                {plan.itinerary.map((item, i) => (
                  <TimelineItem key={item.id} item={item} index={i} isLast={i === plan.itinerary.length - 1} />
                ))}
              </div>
            </div>

            {/* Expense summary */}
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-2xl text-plum">Expenses</h2>
                <Link to={`/plans/${plan.id}/expenses`} className="text-sm font-medium text-plum hover:underline">
                  View all →
                </Link>
              </div>
              <div className="rounded-xl2 bg-white/60 p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted">Total</p>
                    <p className="mt-1 font-display text-xl text-plum">{formatINR(total)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted">Paid</p>
                    <p className="mt-1 font-display text-xl text-success">{formatINR(paid)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted">Remaining</p>
                    <p className="mt-1 font-display text-xl text-rose">{formatINR(remaining)}</p>
                  </div>
                </div>
                <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-plum/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-success"
                  />
                </div>

                {settlement.transactions.length > 0 && (
                  <div className="mt-6 flex flex-col gap-2 border-t border-plum/10 pt-5">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">Settlement</p>
                    {settlement.transactions.map((t, i) => (
                      <p key={i} className="text-sm text-ink">
                        <span className="font-medium text-plum">{nameFor(t.from)}</span> owes{" "}
                        <span className="font-medium text-plum">{nameFor(t.to)}</span>{" "}
                        <span className="font-semibold">{formatINR(t.amount)}</span>
                      </p>
                    ))}
                  </div>
                )}

                <Link to={`/plans/${plan.id}/expenses`}>
                  <Button variant="primary" size="md" className="mt-5">
                    Settle expenses
                  </Button>
                </Link>
              </div>
            </div>

            {/* Group notes */}
            <div>
              <h2 className="mb-5 font-display text-2xl text-plum">Group notes</h2>
              <div className="rounded-xl2 bg-white/60 p-6">
                <div className="flex flex-col gap-3">
                  <AnimatePresence initial={false}>
                    {plan.notes.map((note) => (
                      <motion.div
                        key={note.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={cn(
                          "rounded-xl2 px-4 py-3 text-sm",
                          note.system ? "bg-rose-light/40 text-plum italic" : "bg-plum/5 text-ink"
                        )}
                      >
                        {!note.system && note.author && (
                          <span className="mr-1.5 font-medium text-plum">{nameFor(note.author)}:</span>
                        )}
                        {note.text}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <div className="mt-4 flex gap-2">
                  <input
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
                    placeholder="Add a note for the group..."
                    className="flex-1 rounded-full border border-plum/15 bg-white px-4 py-2.5 text-sm text-ink outline-none focus-visible:border-plum"
                  />
                  <Button size="sm" onClick={handleAddNote}>
                    Post
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="flex h-fit flex-col gap-6">
            <div className="rounded-xl2 bg-white/70 p-5 shadow-card">
              <EventImage src={event.image} alt={event.title} className="aspect-[4/3]" />
              <p className="mt-4 font-display text-lg text-plum">{event.title}</p>
              <p className="mt-1 text-sm text-muted">{formatDateLong(event.date)}</p>
              <p className="text-sm text-muted">{event.venue}, {event.city}</p>
              <p className="mt-3 text-sm font-medium text-plum">{formatINR(event.price)} · General ticket</p>
            </div>

            <div className="rounded-xl2 border border-plum/10 p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">Quick actions</p>
              <div className="flex flex-col gap-2">
                <Link to={`/plans/${plan.id}/expenses`} className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-ink hover:bg-rose-light/40">
                  <Receipt size={15} className="text-plum" /> Add expense
                </Link>
                <button onClick={() => setInviteOpen(true)} className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm text-ink hover:bg-rose-light/40">
                  <UserPlus size={15} className="text-plum" /> Invite friend
                </button>
                <Link to={`/plans/${plan.id}/itinerary`} className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-ink hover:bg-rose-light/40">
                  <CalendarClock size={15} className="text-plum" /> Edit itinerary
                </Link>
                <button
                  onClick={() => showToast("Plan link copied")}
                  className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm text-ink hover:bg-rose-light/40"
                >
                  <Share2 size={15} className="text-plum" /> Share plan
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite a friend">
        <div className="flex flex-col gap-2">
          {notConfirmedFriends.length === 0 && (
            <p className="text-sm text-muted">Everyone's already in this plan.</p>
          )}
          {notConfirmedFriends.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                handleInvite(f.id);
                setInviteOpen(false);
              }}
              className="flex items-center gap-3 rounded-xl2 border border-plum/10 px-4 py-3 text-left hover:border-plum/25"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full font-display text-sm text-ivory"
                style={{ backgroundColor: f.color }}
              >
                {f.avatar}
              </span>
              <span className="flex items-center gap-2 text-sm font-medium text-ink">
                <PlusCircle size={14} className="text-plum" /> {f.name}
              </span>
            </button>
          ))}
        </div>
      </Modal>
    </PageTransition>
  );
}
