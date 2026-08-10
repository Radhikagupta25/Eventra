import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, ArrowRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import FlowerDecoration from "../components/FlowerDecoration";
import SectionHeading from "../components/SectionHeading";
import CategoryButton from "../components/CategoryButton";
import EventCard from "../components/EventCard";
import Button from "../components/Button";
import { CATEGORIES, EVENTS } from "../data/dummyData";

export default function Landing() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("New Delhi");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("city", location);
    navigate(`/explore?${params.toString()}`);
  };

  const featured = EVENTS.slice(0, 5);
  const trending = EVENTS.slice(2, 6);

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-24 pt-16 lg:px-10 lg:pt-24">
        <FlowerDecoration variant="five-petal" size={70} className="absolute left-[4%] top-16 hidden lg:block" duration={11} />
        <FlowerDecoration variant="daisy" size={54} className="absolute right-[8%] top-8 hidden lg:block" duration={9} delay={0.5} />
        <FlowerDecoration variant="stem" size={90} className="absolute right-[2%] top-40 hidden xl:block" duration={13} delay={1} />
        <FlowerDecoration variant="scattered" size={80} className="absolute left-[10%] bottom-0 hidden lg:block" duration={10} delay={0.3} />

        <div className="relative mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-block rounded-full bg-rose-light px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-plum"
          >
            Discover · Plan · Experience
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance font-display text-4xl font-medium leading-[1.1] text-plum sm:text-5xl lg:text-6xl"
          >
            Find something worth going to.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-xl text-balance text-lg text-muted"
          >
            Discover experiences, bring your people together, and let Eventra handle the planning.
          </motion.p>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-10 flex max-w-2xl flex-col gap-2 rounded-xl2 bg-white/80 p-2 shadow-soft sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2.5 px-3 py-2.5">
              <Search size={17} className="shrink-0 text-plum/60" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events, artists, venues..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
            </div>
            <div className="hidden h-6 w-px bg-plum/10 sm:block" />
            <div className="flex items-center gap-2 px-3 py-2.5 sm:w-40">
              <MapPin size={15} className="shrink-0 text-plum/60" />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent text-sm text-ink focus:outline-none"
              >
                <option>New Delhi</option>
                <option>Noida</option>
                <option>Gurgaon</option>
              </select>
            </div>
            <div className="hidden h-6 w-px bg-plum/10 sm:block" />
            <div className="flex items-center gap-2 px-3 py-2.5 sm:w-36">
              <Calendar size={15} className="shrink-0 text-plum/60" />
              <span className="text-sm text-muted">Any date</span>
            </div>
            <Button type="submit" icon={ArrowRight} className="shrink-0">
              Search
            </Button>
          </motion.form>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <SectionHeading eyebrow="Browse" title="What are you in the mood for?" />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((c) => (
            <CategoryButton
              key={c.id}
              label={c.label}
              icon={c.icon}
              onClick={() => navigate(`/explore?category=${c.id}`)}
            />
          ))}
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="relative mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <FlowerDecoration variant="leaf" size={60} className="absolute -left-2 top-10 hidden lg:block" duration={10} />
        <SectionHeading
          eyebrow="This week"
          title="Featured events"
          subtitle="Hand-picked experiences happening across Delhi NCR."
          action={
            <Button variant="ghost" size="sm" icon={ArrowRight} onClick={() => navigate("/explore")}>
              View all
            </Button>
          }
        />
        <div className="mt-8 flex gap-5 overflow-x-auto pb-4">
          {featured.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <EventCard event={event} variant="wide" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* SOCIAL PLANNING SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="relative overflow-hidden rounded-xl2 bg-plum px-8 py-16 text-center sm:px-16">
          <FlowerDecoration variant="five-petal" color="#F4D6DE" size={64} className="absolute left-6 top-6 opacity-70" duration={10} />
          <FlowerDecoration variant="daisy" color="#A78BCE" size={54} className="absolute bottom-8 right-10 opacity-70" duration={12} delay={0.6} />
          <FlowerDecoration variant="scattered" color="#D98FA8" size={70} className="absolute right-16 top-10 opacity-60 hidden sm:block" duration={9} delay={0.3} />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto max-w-xl"
          >
            <h2 className="text-balance font-display text-3xl font-medium text-ivory sm:text-4xl">
              Going with friends?
            </h2>
            <p className="mt-4 text-rose-light">
              Create one shared plan instead of 17 messages.
            </p>
            <Button
              variant="soft"
              size="lg"
              icon={ArrowRight}
              className="mt-8"
              onClick={() => navigate("/explore")}
            >
              Plan together
            </Button>
          </motion.div>
        </div>
      </section>

      {/* TRENDING NEAR YOU */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <SectionHeading eyebrow="Nearby" title="Trending near you" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
