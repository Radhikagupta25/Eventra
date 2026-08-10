import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Bookmark, Share2, Star, MapPin, Minus, Plus, Users } from "lucide-react";
import PageTransition from "../components/PageTransition";
import FlowerDecoration from "../components/FlowerDecoration";
import EventCard from "../components/EventCard";
import AvatarGroup from "../components/AvatarGroup";
import Button from "../components/Button";
import Modal from "../components/Modal";
import { EVENTS, getEventById } from "../data/dummyData";
import { formatINR, formatDateLong } from "../lib/format";
import { useBookmarks } from "../hooks/useBookmarks";
import { useToast } from "../hooks/useToast";
import { cn } from "../lib/cn";

export default function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const event = getEventById(eventId);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const [ticketType, setTicketType] = useState(event?.tickets?.[0]?.id);
  const [quantity, setQuantity] = useState(2);
  const [bookingOpen, setBookingOpen] = useState(false);

  const related = useMemo(
    () => EVENTS.filter((e) => e.id !== eventId && e.category === event?.category).slice(0, 3),
    [eventId, event]
  );

  if (!event) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="font-display text-3xl text-plum">Event not found</h1>
          <Button className="mt-6" onClick={() => navigate("/explore")}>
            Back to Explore
          </Button>
        </div>
      </PageTransition>
    );
  }

  const selectedTicket = event.tickets.find((t) => t.id === ticketType) || event.tickets[0];
  const total = selectedTicket.price * quantity;
  const saved = isBookmarked(event.id);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: event.title, url });
      } catch (e) {
        // user cancelled — no-op
      }
    } else {
      await navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard");
    }
  };

  return (
    <PageTransition>
      <section className="relative">
        <div className="relative h-[46vh] min-h-[320px] w-full overflow-hidden sm:h-[54vh]">
          <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />

          <div className="absolute left-4 right-4 top-4 flex items-center justify-between sm:left-8 sm:right-8 sm:top-6">
            <button
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/85 text-plum backdrop-blur-sm transition-colors hover:bg-ivory"
              aria-label="Back"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => toggleBookmark(event.id)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/85 text-plum backdrop-blur-sm transition-colors hover:bg-ivory"
                aria-label="Save"
              >
                <Bookmark size={17} fill={saved ? "#6F3D5A" : "none"} />
              </button>
              <button
                onClick={handleShare}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/85 text-plum backdrop-blur-sm transition-colors hover:bg-ivory"
                aria-label="Share"
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="relative mx-auto -mt-14 max-w-6xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl2 bg-white p-6 shadow-lift sm:p-9"
          >
            <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-rose-light px-3 py-1 text-xs font-medium text-plum">
                    {event.category[0].toUpperCase() + event.category.slice(1)}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-ink">
                    <Star size={14} className="fill-lavender text-lavender" /> {event.rating}
                  </span>
                </div>

                <h1 className="mt-4 font-display text-3xl leading-tight text-plum sm:text-4xl">{event.title}</h1>

                <div className="mt-4 flex flex-col gap-1.5 text-muted">
                  <p>{formatDateLong(event.date)} · {event.time} onwards</p>
                  <p className="flex items-center gap-1.5">
                    <MapPin size={15} /> {event.venue}, {event.city}
                  </p>
                </div>

                <div className="mt-8">
                  <h2 className="font-display text-xl text-plum">About this event</h2>
                  <p className="mt-3 leading-relaxed text-ink/80">{event.description}</p>
                </div>

                <div className="mt-8">
                  <h2 className="font-display text-xl text-plum">Highlights</h2>
                  <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {event.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-xl2 bg-rose-light/40 px-3 py-3 text-center text-sm font-medium text-plum"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {event.friendsInterested?.length > 0 && (
                  <div className="mt-8 flex items-center justify-between rounded-xl2 bg-lavender-light/30 border border-lavender/20 px-5 py-4">
                    <div className="flex items-center gap-3">
                      <AvatarGroup friendIds={event.friendsInterested} size={30} />
                      <p className="text-sm text-ink">
                        <span className="font-medium">{event.friendsInterested.length} friends</span> are interested
                      </p>
                    </div>
                    <button className="flex items-center gap-1 text-sm font-medium text-plum">
                      <Users size={14} /> Invite your people →
                    </button>
                  </div>
                )}

                <div className="relative mt-10 overflow-hidden rounded-xl2 bg-rose-light/30 p-6">
                  <FlowerDecoration variant="leaf" size={40} className="absolute right-4 top-4" duration={9} />
                  <p className="text-xs font-semibold uppercase tracking-wide text-plum">Location</p>
                  <p className="mt-1 font-display text-lg text-plum">{event.venue}</p>
                  <p className="text-sm text-muted">{event.city}</p>
                  <div className="mt-4 flex h-32 items-center justify-center rounded-lg border border-dashed border-plum/20 text-sm text-muted">
                    Map preview
                  </div>
                </div>
              </div>

              {/* TICKETS SIDEBAR */}
              <aside className="h-fit rounded-xl2 border border-plum/10 p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Tickets</p>
                <div className="mt-3 flex flex-col gap-2">
                  {event.tickets.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTicketType(t.id)}
                      className={cn(
                        "flex items-center justify-between rounded-xl2 border px-4 py-3 text-left transition-colors",
                        ticketType === t.id ? "border-plum bg-plum/5" : "border-plum/10 hover:border-plum/25"
                      )}
                    >
                      <span className="text-sm font-medium text-ink">{t.label}</span>
                      <span className="text-sm font-semibold text-plum">{formatINR(t.price)}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm text-muted">Quantity</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-plum/20 text-plum hover:bg-plum/5"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-4 text-center font-medium text-ink">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-plum/20 text-plum hover:bg-plum/5"
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-plum/10 pt-4">
                  <span className="text-sm text-muted">Total</span>
                  <motion.span key={total} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-display text-xl text-plum">
                    {formatINR(total)}
                  </motion.span>
                </div>

                <Link to={`/plans/create/${event.id}`} className="mt-6 block">
                  <Button variant="primary" size="lg" className="w-full">
                    Plan with Friends
                  </Button>
                </Link>
                <Button variant="secondary" size="md" className="mt-3 w-full" onClick={() => setBookingOpen(true)}>
                  Book Solo
                </Button>
              </aside>
            </div>
          </motion.div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
          <h2 className="font-display text-2xl text-plum">More like this</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}

      <Modal open={bookingOpen} onClose={() => setBookingOpen(false)} title="Booking confirmed">
        <div className="text-center py-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success"
          >
            ✓
          </motion.div>
          <p className="mt-4 font-display text-xl text-plum">You're going!</p>
          <p className="mt-1 text-sm text-muted">
            {quantity} × {selectedTicket.label} ticket{quantity > 1 ? "s" : ""} for {event.title} — {formatINR(total)}
          </p>
          <Button className="mt-6 w-full" onClick={() => setBookingOpen(false)}>
            Done
          </Button>
        </div>
      </Modal>
    </PageTransition>
  );
}
