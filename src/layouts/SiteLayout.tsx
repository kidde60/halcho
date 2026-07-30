import { Link, NavLink, Outlet } from "react-router-dom";
import logo from "../assets/logo.png";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/rooms", label: "Rooms" },
  { to: "/amenities", label: "Amenities" },
  { to: "/booking", label: "Booking" },
  { to: "/contact", label: "Contact" },
];

const SiteLayout = () => {
  return (
    <div className="min-h-screen bg-[#fffaf3] text-zinc-900">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-6rem] top-24 h-80 w-80 rounded-full bg-orange-500/15 blur-3xl" />
        <div className="absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-orange-300/20 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex  flex-col gap-4 px-16 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <img src={logo} alt="Halcho Holiday Hotel" className="w-52 h-20" />
            {/* <p className="text-xs font-bold uppercase tracking-[0.32em] text-orange-600">
              Halcho Holiday Hotel
            </p> */}
          </div>

          <nav className="flex flex-wrap gap-2" aria-label="Main">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "rounded-full border px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] transition",
                    isActive
                      ? "border-orange-500 bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-700",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <div className="mx-auto px-16 py-4 sm:py-8 lg:py-8">
        <Outlet />
      </div>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex px-16 flex-col gap-6 py-8 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-orange-600">
              Halcho Holiday Hotel
            </p>
            <p className="mt-2 leading-7">
              Comfortable rooms, warm hospitality, and easy booking for every
              kind of trip.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 font-semibold text-zinc-700">
            <Link className="transition hover:text-orange-500" to="/booking">
              Book now
            </Link>
            <Link className="transition hover:text-orange-500" to="/contact">
              Contact reservations
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SiteLayout;
