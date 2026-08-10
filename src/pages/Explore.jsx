import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import PageTransition from "../components/PageTransition";
import FilterBar from "../components/FilterBar";
import EventCard from "../components/EventCard";
import EmptyState from "../components/EmptyState";
import { EVENTS } from "../data/dummyData";

function priceMatches(price, bucket) {
  if (bucket === "all") return true;
  if (bucket === "under-700") return price < 700;
  if (bucket === "700-1200") return price >= 700 && price <= 1200;
  if (bucket === "over-1200") return price > 1200;
  return true;
}

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "all",
    city: searchParams.get("city") || "All cities",
    price: "all",
    sort: "recommended",
  });

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setFilters((f) => ({ ...f, category: cat }));
  }, [searchParams]);

  const results = useMemo(() => {
    let list = EVENTS.filter((e) => {
      const matchesQuery =
        !query ||
        e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.venue.toLowerCase().includes(query.toLowerCase()) ||
        e.city.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = filters.category === "all" || e.category === filters.category;
      const matchesCity = filters.city === "All cities" || e.city === filters.city;
      const matchesPrice = priceMatches(e.price, filters.price);
      return matchesQuery && matchesCategory && matchesCity && matchesPrice;
    });

    if (filters.sort === "soonest") {
      list = [...list].sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (filters.sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (filters.sort === "popular") {
      list = [...list].sort((a, b) => (b.friendsInterested?.length || 0) - (a.friendsInterested?.length || 0));
    }
    return list;
  }, [query, filters]);

  const clearFilters = () => {
    setQuery("");
    setFilters({ category: "all", city: "All cities", price: "all", sort: "recommended" });
    setSearchParams({});
  };

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-12 lg:px-10">
        <div className="mb-8">
          <h1 className="font-display text-4xl text-plum">Explore what's happening.</h1>
          <p className="mt-2 text-muted">Find your next plan.</p>
        </div>

        <div className="mb-6 flex items-center gap-2.5 rounded-full bg-white/70 px-4 py-3 shadow-card">
          <Search size={17} className="shrink-0 text-plum/60" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, artists, venues..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
        </div>

        <FilterBar filters={filters} setFilters={setFilters} />

        <p className="mt-6 text-sm text-muted">
          {results.length} event{results.length !== 1 ? "s" : ""} found
        </p>

        <motion.div layout className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <EventCard event={event} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {results.length === 0 && (
          <div className="mt-6">
            <EmptyState
              title="No plans match that search yet."
              subtitle="Try a different category, city, or price range."
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          </div>
        )}
      </section>
    </PageTransition>
  );
}
