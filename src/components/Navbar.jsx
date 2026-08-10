import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronDown, LogOut, Settings, User, Menu, X } from "lucide-react";
import { cn } from "../lib/cn";

const LINKS = [
  { to: "/", label: "Discover" },
  { to: "/explore", label: "Explore" },
  { to: "/plans", label: "My Plans" },
  { to: "/explore?groups=1", label: "Groups" },
];

export default function Navbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-plum/8 bg-ivory/90 backdrop-saturate-150">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="font-display text-2xl tracking-wide text-plum">
          EVENTRA
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium text-ink/80 transition-colors hover:text-plum",
                  isActive && link.to === "/" && "text-plum"
                )
              }
              end={link.to === "/"}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative hidden sm:block">
            <button
              onClick={() => {
                setNotifOpen((v) => !v);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-plum transition-colors hover:bg-plum/5"
            >
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose" />
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-72 rounded-xl2 bg-white p-4 shadow-lift"
                >
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Notifications</p>
                  <div className="flex flex-col gap-3 text-sm">
                    <p className="text-ink">
                      <span className="font-medium text-plum">Priya</span> joined The Local Train Squad.
                    </p>
                    <p className="text-ink">
                      <span className="font-medium text-plum">Reminder:</span> Comedy Night is 2 days away.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              onClick={() => {
                setProfileOpen((v) => !v);
                setNotifOpen(false);
              }}
              className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-plum/5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-plum font-display text-sm text-ivory">
                Y
              </span>
              <ChevronDown size={14} className="hidden text-plum sm:block" />
            </button>
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-52 overflow-hidden rounded-xl2 bg-white p-1.5 shadow-lift"
                >
                  {[
                    { icon: User, label: "Your profile" },
                    { icon: Settings, label: "Settings" },
                    { icon: LogOut, label: "Sign out" },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-ink transition-colors hover:bg-rose-light/50"
                    >
                      <Icon size={15} className="text-plum" />
                      {label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-plum md:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-plum/8 md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-3">
              {LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink hover:bg-rose-light/40"
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
