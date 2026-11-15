import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { business } from "../data/site";
import useOpenNow from "../hooks/useOpenNow";
import logo from "../assets/img/logo.svg";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/visit", label: "Visit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isOpen } = useOpenNow();
  const location = useLocation();

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    // Block body deliberately: an implicit-return arrow here would hand
    // setOpen's return value to React as the effect's cleanup function.
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-obsidian/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-page flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label={business.name}>
          <img
            src={logo}
            alt={`${business.name} logo`}
            className="h-12 w-auto invert sm:h-14"
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span
              className={`h-2 w-2 rounded-full ${
                isOpen ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" : "bg-slate-600"
              }`}
            />
            {isOpen ? "Open now" : "Closed"}
          </span>
          <a href={business.phoneHref} className="btn-primary !px-5 !py-2.5">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {business.phone}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-white/15 bg-white/5 p-2.5 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-obsidian/95 backdrop-blur-xl lg:hidden"
        >
          <ul className="container-page flex flex-col py-4">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `block border-b border-white/5 py-3.5 text-base font-medium ${
                      isActive ? "text-accent" : "text-slate-300"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="container-page pb-6">
            <a href={business.phoneHref} className="btn-primary w-full">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {business.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
