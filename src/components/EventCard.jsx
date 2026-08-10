import { motion } from "framer-motion";
import { Bookmark, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import EventImage from "./EventImage";
import AvatarGroup from "./AvatarGroup";
import { formatINR } from "../lib/format";
import { useBookmarks } from "../hooks/useBookmarks";
import { cn } from "../lib/cn";

const CATEGORY_LABELS = {
  music: "Music",
  sports: "Sports",
  comedy: "Comedy",
  technology: "Technology",
  art: "Art",
  food: "Food",
  workshops: "Workshops",
};

export default function EventCard({ event, className, variant = "grid" }) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(event.id);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl2 bg-white/70 shadow-card",
        variant === "wide" ? "w-[300px] shrink-0 sm:w-[320px]" : "w-full",
        className
      )}
    >
      <div className="relative">
        <Link to={`/events/${event.id}`} aria-label={event.title}>
          <EventImage
            src={event.image}
            alt={event.title}
            className="aspect-[4/3]"
            imgClassName="group-hover:scale-[1.06]"
          />
        </Link>
        <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-xs font-medium text-plum backdrop-blur-[2px]">
          {CATEGORY_LABELS[event.category]}
        </span>
        <motion.button
          onClick={(e) => {
            e.preventDefault();
            toggleBookmark(event.id);
          }}
          whileTap={{ scale: 0.8 }}
          aria-label={saved ? "Remove bookmark" : "Save event"}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-plum backdrop-blur-[2px] transition-colors hover:bg-ivory"
        >
          <motion.span
            animate={saved ? { scale: [1, 1.3, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <Bookmark size={16} fill={saved ? "#6F3D5A" : "none"} />
          </motion.span>
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <Link to={`/events/${event.id}`}>
            <h3 className="font-display text-lg leading-snug text-plum transition-colors group-hover:text-plum-dark">
              {event.title}
            </h3>
          </Link>
          <p className="mt-1 text-sm text-muted">
            {event.displayDate} · {event.time}
          </p>
          <p className="flex items-center gap-1 text-sm text-muted">
            <MapPin size={13} className="shrink-0" />
            {event.venue}, {event.city}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div>
            <p className="text-sm font-semibold text-plum">{formatINR(event.price)} onwards</p>
            {event.friendsInterested?.length > 0 && (
              <div className="mt-1.5 flex items-center gap-1.5">
                <AvatarGroup friendIds={event.friendsInterested} max={3} size={20} />
                <span className="text-xs text-muted">
                  {event.friendsInterested.length} friend{event.friendsInterested.length > 1 ? "s" : ""} interested
                </span>
              </div>
            )}
          </div>
          <Link
            to={`/events/${event.id}`}
            className="translate-x-0 text-sm font-medium text-plum opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 sm:opacity-100"
          >
            View →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
