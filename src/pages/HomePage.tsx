import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  highlights,
  hotelFacts,
  photoGallery,
  testimonials,
} from "../data/hotelContent";

const HomePage = () => {
  useEffect(() => {
    document.title = "Halcho Holiday Hotel | Home";
  }, []);

  return (
    <main>
      <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative z-10">
          <p className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
            Welcome to Halcho Holiday Hotel
          </p>
          <h2 className="mt-6 max-w-2xl text-xl font-semibold leading-none text-zinc-900 sm:text-2xl lg:text-3xl">
            Book a stay built around comfort, good food, and warm service.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
            Settle into a relaxed retreat with elegant rooms, local hospitality,
            and easy booking for business trips, family getaways, and weekend
            escapes.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              to="/booking"
            >
              Reserve your room
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 font-semibold text-zinc-900 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
              to="/rooms"
            >
              Explore rooms
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {hotelFacts.map((fact) => (
              <article
                key={fact.label}
                className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <strong className="block text-3xl font-semibold text-orange-600">
                  {fact.value}
                </strong>
                <span className="mt-2 block text-sm text-zinc-600">
                  {fact.label}
                </span>
              </article>
            ))}
          </div>
          <section className="mt-10 grid gap-4 pb-10 sm:grid-cols-2 xl:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm leading-7 text-zinc-700 shadow-sm"
              >
                {item}
              </div>
            ))}
          </section>
        </div>

        <div className="relative min-h-[440px] lg:min-h-[600px]">
          <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-2xl shadow-orange-100/60">
            <img
              src={photoGallery[0].src}
              alt={photoGallery[0].alt}
              className="h-full w-full object-cover"
            />
            {/* <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" /> */}
            <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-zinc-200 bg-white/90 p-6 shadow-lg backdrop-blur">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
                Halcho experience
              </span>
              <strong className="mt-3 block max-w-md text-2xl leading-tight text-zinc-900 sm:text-3xl">
                Quiet evenings, restful nights, easy mornings.
              </strong>
            </div>
          </div>
          <div className="absolute left-4 top-4 rounded-2xl border border-orange-200 bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25">
            Fresh breakfast
            <span className="block text-xs font-normal text-white/80">
              Available every morning
            </span>
          </div>
          <div className="absolute bottom-8 right-4 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-lg shadow-black/10">
            Secure parking
            <span className="block text-xs font-normal text-zinc-500">
              Covered and monitored
            </span>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
              Photo gallery
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-zinc-900 sm:text-4xl">
              A moving look at the hotel.
            </h3>
          </div>
          <p className="hidden max-w-md text-right text-sm leading-7 text-zinc-500 md:block">
            A continuous scroll of the hotel exterior, rooms, and dining spaces
            so guests can preview the experience at a glance.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-[2rem] border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="scroll-track flex w-max gap-4">
            {[...photoGallery, ...photoGallery].map((photo, index) => (
              <figure
                key={`${photo.alt}-${index}`}
                className="w-[280px] shrink-0 sm:w-[340px]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-56 w-full rounded-[1.5rem] object-cover"
                />
                <figcaption className="mt-3 text-sm font-semibold text-zinc-700">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
            Guest stories
          </p>
          <h3 className="mt-3 text-3xl font-semibold text-zinc-900 sm:text-4xl">
            People come for the stay, then return for the service.
          </h3>
          <p className="mt-4 text-zinc-600 leading-7">
            A few words from guests who came for a stay and left with a plan to
            come back.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 text-zinc-700 shadow-xl shadow-orange-100/40"
            >
              <p className="text-base leading-8">{item.quote}</p>
              <footer className="mt-6 border-t border-zinc-200 pt-4">
                <strong className="block text-zinc-900">{item.name}</strong>
                <span className="mt-1 block text-xs uppercase tracking-[0.22em] text-orange-600">
                  {item.role}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
