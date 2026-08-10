import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Car, MapPin, Train, UtensilsCrossed } from "lucide-react";
import PageTransition from "../components/PageTransition";
import FlowerDecoration from "../components/FlowerDecoration";
import TimelineItem from "../components/TimelineItem";
import Button from "../components/Button";
import Modal from "../components/Modal";
import { getEventById } from "../data/dummyData";
import { usePlans } from "../hooks/usePlans";
import { useToast } from "../hooks/useToast";

const NEARBY = [
  { id: "nb-1", type: "Restaurant", name: "Diva Ristorante", note: "7 min from venue", icon: UtensilsCrossed },
  { id: "nb-2", type: "Cafe", name: "Blue Tokai Coffee", note: "4 min from venue", icon: UtensilsCrossed },
  { id: "nb-3", type: "Parking", name: "Gate 4 Parking Lot", note: "On-site", icon: Car },
  { id: "nb-4", type: "Metro", name: "JLN Stadium Metro Station", note: "9 min walk", icon: Train },
];

export default function PlanItinerary() {
  const { planId } = useParams();
  const { getPlan, updatePlan } = usePlans();
  const { showToast } = useToast();
  const plan = getPlan(planId);
  const event = plan ? getEventById(plan.eventId) : null;

  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ time: "", label: "", note: "" });

  if (!plan || !event) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="font-display text-3xl text-plum">Plan not found</h1>
        </div>
      </PageTransition>
    );
  }

  const handleAdd = () => {
    if (!form.time || !form.label) return;
    updatePlan(plan.id, (p) => ({
      itinerary: [...p.itinerary, { id: `it-${Date.now()}`, ...form }],
    }));
    setForm({ time: "", label: "", note: "" });
    setAddOpen(false);
  };

  const handleDelete = (id) => {
    updatePlan(plan.id, (p) => ({ itinerary: p.itinerary.filter((i) => i.id !== id) }));
  };

  const handleAddToPlan = (spot) => {
    updatePlan(plan.id, (p) => ({
      itinerary: [
        ...p.itinerary,
        { id: `it-${Date.now()}`, time: "TBD", label: spot.name, note: `${spot.type} · ${spot.note}` },
      ],
    }));
    showToast(`${spot.name} added to itinerary`);
  };

  return (
    <PageTransition>
      <section className="relative mx-auto max-w-4xl px-6 py-14 lg:px-10">
        <FlowerDecoration variant="scattered" size={70} className="absolute -left-4 top-4 hidden lg:block" duration={11} />
        <FlowerDecoration variant="leaf" size={50} className="absolute -right-2 bottom-10 hidden lg:block" duration={9} delay={0.5} />

        <div className="mb-10 text-center">
          <h1 className="font-display text-4xl text-plum">Your day, beautifully planned.</h1>
          <p className="mt-2 text-muted">{event.title} · {event.displayDate}</p>
        </div>

        <div className="mb-4 rounded-xl2 bg-rose-light/40 px-5 py-3 text-center text-sm text-plum">
          Your dinner is 7 minutes from the venue.
        </div>

        <div className="mb-10 rounded-xl2 bg-white/60 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl text-plum">Timeline</h2>
            <button onClick={() => setAddOpen(true)} className="flex items-center gap-1 text-sm font-medium text-plum hover:underline">
              <Plus size={14} /> Add activity
            </button>
          </div>
          {plan.itinerary.map((item, i) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={i}
              isLast={i === plan.itinerary.length - 1}
              onDelete={handleDelete}
            />
          ))}
        </div>

        <div>
          <h2 className="mb-4 font-display text-xl text-plum">Nearby recommendations</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {NEARBY.map((spot, i) => (
              <motion.div
                key={spot.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-center justify-between gap-3 rounded-xl2 border border-plum/10 bg-white/60 p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-light/60 text-plum">
                    <spot.icon size={16} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted">{spot.type}</p>
                    <p className="font-medium text-ink">{spot.name}</p>
                    <p className="flex items-center gap-1 text-xs text-muted">
                      <MapPin size={11} /> {spot.note}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleAddToPlan(spot)}
                  className="shrink-0 rounded-full bg-plum/5 px-3 py-1.5 text-xs font-medium text-plum hover:bg-plum/10"
                >
                  Add to plan
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add an activity">
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Time</label>
            <input
              value={form.time}
              onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
              placeholder="e.g. 6:45 PM"
              className="w-full rounded-xl2 border border-plum/15 bg-white px-4 py-2.5 text-sm outline-none focus-visible:border-plum"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Activity</label>
            <input
              value={form.label}
              onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
              placeholder="e.g. Grab merch"
              className="w-full rounded-xl2 border border-plum/15 bg-white px-4 py-2.5 text-sm outline-none focus-visible:border-plum"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Note (optional)</label>
            <input
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className="w-full rounded-xl2 border border-plum/15 bg-white px-4 py-2.5 text-sm outline-none focus-visible:border-plum"
            />
          </div>
          <Button className="mt-2 w-full" onClick={handleAdd}>
            Add to timeline
          </Button>
        </div>
      </Modal>
    </PageTransition>
  );
}
