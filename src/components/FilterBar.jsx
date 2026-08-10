import { ChevronDown } from "lucide-react";
import { CATEGORIES } from "../data/dummyData";
import { cn } from "../lib/cn";

const CITIES = ["All cities", "New Delhi", "Noida", "Gurgaon", "Aerocity", "Hauz Khas"];
const PRICES = [
  { id: "all", label: "Any price" },
  { id: "under-700", label: "Under ₹700" },
  { id: "700-1200", label: "₹700 – ₹1,200" },
  { id: "over-1200", label: "Above ₹1,200" },
];
const SORTS = [
  { id: "recommended", label: "Recommended" },
  { id: "soonest", label: "Soonest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "popular", label: "Most Popular" },
];

function Select({ value, onChange, options, labelKey = "label", valueKey = "id" }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-full border border-plum/15 bg-white/70 py-2.5 pl-4 pr-9 text-sm text-ink outline-none transition-colors hover:border-plum/30 focus-visible:border-plum"
      >
        {options.map((opt) =>
          typeof opt === "string" ? (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ) : (
            <option key={opt[valueKey]} value={opt[valueKey]}>
              {opt[labelKey]}
            </option>
          )
        )}
      </select>
      <ChevronDown size={14} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-plum/60" />
    </div>
  );
}

export default function FilterBar({ filters, setFilters }) {
  const update = (key) => (val) => setFilters((f) => ({ ...f, [key]: val }));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={() => update("category")("all")}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition-colors",
            filters.category === "all" ? "bg-plum text-ivory" : "bg-white/70 text-plum hover:bg-rose-light/50"
          )}
        >
          All categories
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => update("category")(c.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              filters.category === c.id ? "bg-plum text-ivory" : "bg-white/70 text-plum hover:bg-rose-light/50"
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Select value={filters.city} onChange={update("city")} options={CITIES} />
        <Select value={filters.price} onChange={update("price")} options={PRICES} />
        <div className="ml-auto flex items-center gap-2">
          <span className="text-sm text-muted">Sort</span>
          <Select value={filters.sort} onChange={update("sort")} options={SORTS} />
        </div>
      </div>
    </div>
  );
}
