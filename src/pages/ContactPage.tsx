import { useEffect } from "react";
import { Link } from "react-router-dom";
import { hotelLocation } from "../data/hotelContent";

const ContactPage = () => {
  useEffect(() => {
    document.title = "Halcho Holiday Hotel | Contact";
  }, []);

  return (
    <main>
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
          Visit us
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-zinc-900 sm:text-4xl">
          Halcho Holiday Hotel, ready when you are.
        </h2>
        <p className="mt-4 text-zinc-600 leading-7">
          Book online, call our front desk, or send a special request for group
          reservations and events.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-lg shadow-orange-100/50">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
            Find us
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-zinc-900">
            37 Juba/Maruzi Road, Lira
          </h3>
          <p className="mt-4 text-zinc-600 leading-7">
            Use the map beside this panel to open navigation directly to Halcho
            Holiday Hotel. You can also copy the address into Google Maps, Apple
            Maps, or your preferred navigation app.
          </p>

          <div className="mt-6 space-y-3 text-zinc-700">
            <p>
              <strong className="text-zinc-900">Phone:</strong> +256 700 000 000
            </p>
            <p>
              <strong className="text-zinc-900">Email:</strong>{" "}
              reservations@halchoholidayhotel.com
            </p>
            <p>
              <strong className="text-zinc-900">Location:</strong> Lira,
              Northern Uganda
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              href={hotelLocation.directionsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
            </a>
            <a
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 font-semibold text-zinc-900 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
              href={hotelLocation.openMapUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open pinned map
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-lg shadow-orange-100/50">
          <div className="border-b border-zinc-200 bg-orange-50 px-6 py-4">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
              Map location
            </p>
            <p className="mt-2 text-sm text-zinc-600">
              Tap the map to open turn-by-turn directions to Halcho Holiday
              Hotel.
            </p>
          </div>
          <div className="group relative h-[560px] w-full">
            <iframe
              title="Halcho Holiday Hotel map"
              src={hotelLocation.mapUrl}
              className="h-full w-full border-0"
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className="absolute inset-0 z-10 flex items-end justify-start bg-transparent p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              href={hotelLocation.directionsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open directions to Halcho Holiday Hotel"
            >
              <span className="pointer-events-none inline-flex rounded-full bg-zinc-900/80 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-zinc-900/20 transition group-hover:bg-orange-500">
                Tap map for directions
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[1.75rem] border border-orange-200 bg-orange-50 p-6 shadow-lg shadow-orange-100/60">
        <h3 className="text-2xl font-semibold text-zinc-900">
          Need a group booking?
        </h3>
        <p className="mt-4 leading-7 text-zinc-600">
          We can help with weddings, conferences, family gatherings, and long
          stays. Use the booking page for a quick request, then let our team
          handle the details.
        </p>
        <Link
          className="mt-6 inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          to="/booking"
        >
          Go to booking
        </Link>
      </div>
    </main>
  );
};

export default ContactPage;
