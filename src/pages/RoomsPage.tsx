import { useEffect } from "react";
import { Link } from "react-router-dom";
import { formatCurrency, roomTypes } from "../data/hotelContent";

const RoomsPage = () => {
  useEffect(() => {
    document.title = "Halcho Holiday Hotel | Rooms";
  }, []);

  return (
    <main>
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
          Rooms and suites
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-zinc-900 sm:text-4xl">
          Spaces designed for restful, easy stays.
        </h2>
        <p className="text-zinc-600 leading-7">
          Every room pairs comfort with practical details like Wi-Fi, breakfast,
          and flexible arrival support.
        </p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-4">
        {roomTypes.map((room) => (
          <article
            key={room.name}
            className="overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-lg shadow-orange-100/50"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={room.image}
                alt={room.imageAlt}
                className="h-full w-full object-cover"
              />
              {/* <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/45 via-zinc-950/10 to-transparent" /> */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                <div>
                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    {room.name}
                  </h3>
                </div>
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-orange-500 shadow">
                  {formatCurrency(room.price)} / night
                </span>
              </div>
            </div>
            <div className="p-6">
              <p className="leading-7 text-zinc-600">{room.description}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-zinc-700">
                {room.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          to="/booking"
        >
          Book this stay
        </Link>
      </div>
    </main>
  );
};

export default RoomsPage;
