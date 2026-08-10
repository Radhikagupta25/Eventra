import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-plum/8 bg-white/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <Link to="/" className="font-display text-2xl text-plum">
            EVENTRA
          </Link>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Find something worth going to — and let Eventra handle everything that happens next.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-plum">Product</p>
          <ul className="flex flex-col gap-2 text-sm text-muted">
            <li><Link to="/explore" className="hover:text-plum">Explore events</Link></li>
            <li><Link to="/plans" className="hover:text-plum">My plans</Link></li>
            <li><Link to="/" className="hover:text-plum">Plan with friends</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-plum">Categories</p>
          <ul className="flex flex-col gap-2 text-sm text-muted">
            <li><Link to="/explore?category=music" className="hover:text-plum">Music</Link></li>
            <li><Link to="/explore?category=comedy" className="hover:text-plum">Comedy</Link></li>
            <li><Link to="/explore?category=technology" className="hover:text-plum">Technology</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-plum">Cities</p>
          <ul className="flex flex-col gap-2 text-sm text-muted">
            <li>New Delhi</li>
            <li>Noida</li>
            <li>Gurgaon</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-plum/8 py-5 text-center text-xs text-muted">
        © 2026 Eventra. A prototype built for exploring experiences, together.
      </div>
    </footer>
  );
}
