import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark, Plus } from "lucide-react";
import PageTransition from "../components/PageTransition";
import FlowerDecoration from "../components/FlowerDecoration";
import EventImage from "../components/EventImage";
import AvatarGroup from "../components/AvatarGroup";
import EventCard from "../components/EventCard";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import { EVENTS, getEventById, MY_PLANS_PAST } from "../data/dummyData";
import { formatINR, formatDateLong } from "../lib/format";
import { usePlans } from "../hooks/usePlans";
import { useBookmarks } from "../hooks/useBookmarks";
import { cn } from "../lib/cn";

const TABS = ["Upcoming", "Past", "Saved"];

export default function MyPlans() {
  const navigate = useNavigate();
  const { plans } = usePlans();
  const { bookmarks } = useBookmarks();
  const [tab, setTab] = useState("Upcoming");

  const savedEvents = useMemo(() => EVENTS.filter((e) => bookmarks.includes(e.id)), [bookmarks]);

  return (
    <PageTransition>
      <section className="relative mx-auto max-w-6xl px-6 py-14 lg:px-10">
        <FlowerDecoration variant="five-petal" size={56} className="absolute right-4 top-8 hidden lg:block" duration={11} />

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl text-plum">Your plans.</h1>
            <p className="mt-2 text-muted">Everything you're going to, and everything you might.</p>
          </div>
          <Button icon={Plus} onClick={() => navigate("/explore")}>
            Create a new plan
          </Button>
        </div>

        <div className="mb-8 flex gap-2 border-b border-plum/10">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "relative px-4 py-3 text-sm font-medium transition-colors",
                tab === t ? "text-plum" : "text-muted hover:text-plum"
              )}
            >
              {t}
              {tab === t && (
                <motion.span
                  layoutId="plans-tab-underline"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-plum"
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "Upcoming" && (
            <motion.div
              key="upcoming"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {plans.length === 0 ? (
                <EmptyState
                  title="No plans yet."
                  subtitle="Find something worth going to, then plan it with your friends."
                  actionLabel="Explore events"
                  onAction={() => navigate("/explore")}
                />
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  {plans.map((plan, i) => {
                    const event = getEventById(plan.eventId);
                    if (!event) return null;
                    const confirmed = plan.members.filter((m) => m.status === "confirmed").length;
                    const total = plan.expenses.reduce((s, e) => s + e.amount, 0);
                    return (
                      <motion.div
                        key={plan.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          to={`/plans/${plan.id}`}
                          className="flex gap-4 rounded-xl2 bg-white/70 p-4 shadow-card transition-shadow hover:shadow-lift"
                        >
                          <EventImage src={event.image} alt={event.title} className="h-24 w-24 shrink-0" />
                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <p className="font-display text-lg text-plum">{event.title}</p>
                              <p className="text-sm text-muted">
                                {event.displayDate} · {event.city}
                              </p>
                            </div>
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium text-ink">{formatINR(total)} total</p>
                                <p className="text-xs text-muted">
                                  {confirmed}/{plan.members.length} confirmed
                                </p>
                              </div>
                              <AvatarGroup friendIds={plan.members.map((m) => m.userId).filter((id) => id !== "u-you")} max={3} size={24} />
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {tab === "Past" && (
            <motion.div
              key="past"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {MY_PLANS_PAST.length === 0 ? (
                <EmptyState title="No past plans yet." subtitle="Your completed events will show up here." />
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  {MY_PLANS_PAST.map((plan) => {
                    const event = getEventById(plan.eventId);
                    if (!event) return null;
                    return (
                      <div key={plan.id} className="flex gap-4 rounded-xl2 bg-white/50 p-4 opacity-80">
                        <EventImage src={event.image} alt={event.title} className="h-24 w-24 shrink-0 grayscale" />
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <p className="font-display text-lg text-plum">{plan.name}</p>
                            <p className="text-sm text-muted">{event.city}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-ink">{formatINR(plan.total)} total</p>
                            <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-medium text-success">
                              Completed ✓
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {tab === "Saved" && (
            <motion.div
              key="saved"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {savedEvents.length === 0 ? (
                <EmptyState
                  title="Nothing saved yet."
                  subtitle="Tap the bookmark icon on any event to save it here."
                  actionLabel="Explore events"
                  onAction={() => navigate("/explore")}
                />
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {savedEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </PageTransition>
  );
}
