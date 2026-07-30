import { useEffect } from "react";
import { Link } from "react-router-dom";
import { amenities } from "../data/hotelContent";

const AmenitiesPage = () => {
  useEffect(() => {
    document.title = "Halcho Holiday Hotel | Amenities";
  }, []);

  return (
    <main>
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
          Amenities
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-zinc-900 sm:text-4xl">
          Everything you need for a smooth stay.
        </h2>
        <p className="mt-4 text-zinc-600 leading-7">
          Whether you are here for work, rest, or a celebration, the hotel is
          built to make the experience simple and memorable.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {amenities.map((item) => (
          <article
            key={item.title}
            className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-lg shadow-orange-100/50"
          >
            <h3 className="text-xl font-semibold text-zinc-900">
              {item.title}
            </h3>
            <p className="mt-3 leading-7 text-zinc-600">{item.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 font-semibold text-zinc-900 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
          to="/contact"
        >
          Ask about events
        </Link>
      </div>
    </main>
  );
};

export default AmenitiesPage;
