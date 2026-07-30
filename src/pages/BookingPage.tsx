import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { addDays, formatCurrency, roomTypes } from "../data/hotelContent";

type BookingFormState = {
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  notes: string;
};

const inputClass =
  "w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10";

const BookingPage = () => {
  const today = useMemo(() => new Date(), []);
  const [booking, setBooking] = useState<BookingFormState>({
    fullName: "",
    email: "",
    phone: "",
    checkIn: addDays(today, 1),
    checkOut: addDays(today, 2),
    guests: 1,
    roomType: roomTypes[0].name,
    notes: "",
  });
  const [confirmation, setConfirmation] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Halcho Holiday Hotel | Booking";
  }, []);

  const selectedRoom =
    roomTypes.find((room) => room.name === booking.roomType) ?? roomTypes[0];

  const nights = useMemo(() => {
    const start = new Date(booking.checkIn);
    const end = new Date(booking.checkOut);
    const diff = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
    );
    return Number.isFinite(diff) && diff > 0 ? diff : 1;
  }, [booking.checkIn, booking.checkOut]);

  const totalEstimate = selectedRoom.price * nights;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setConfirmation(
      `Thanks ${booking.fullName || "there"} - your request for ${nights} night(s) in a ${booking.roomType} has been received. Our reservations team will reply shortly.`,
    );
  };

  return (
    <main>
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
          Booking
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-900 sm:text-3xl">
          Quick reservation, transparent pricing, no guesswork.
        </h2>
        <p className="mt-4 text-zinc-600 leading-7">
          Choose your dates, room type, and guest details. We’ll use this
          request to prepare your booking confirmation.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <form
          className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-lg shadow-orange-100/60"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-zinc-700">
              Full name
              <input
                value={booking.fullName}
                onChange={(event) =>
                  setBooking((prev) => ({
                    ...prev,
                    fullName: event.target.value,
                  }))
                }
                className={inputClass}
                type="text"
                placeholder="Your name"
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-zinc-700">
              Email
              <input
                value={booking.email}
                onChange={(event) =>
                  setBooking((prev) => ({ ...prev, email: event.target.value }))
                }
                className={inputClass}
                type="email"
                placeholder="you@example.com"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-zinc-700">
              Phone
              <input
                value={booking.phone}
                onChange={(event) =>
                  setBooking((prev) => ({ ...prev, phone: event.target.value }))
                }
                className={inputClass}
                type="tel"
                placeholder="+256 ..."
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-zinc-700">
              Guests
              <input
                value={booking.guests}
                onChange={(event) =>
                  setBooking((prev) => ({
                    ...prev,
                    guests: Number(event.target.value) || 1,
                  }))
                }
                className={inputClass}
                type="number"
                min="1"
                max="8"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-zinc-700">
              Check-in
              <input
                value={booking.checkIn}
                onChange={(event) =>
                  setBooking((prev) => ({
                    ...prev,
                    checkIn: event.target.value,
                  }))
                }
                className={inputClass}
                type="date"
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-zinc-700">
              Check-out
              <input
                value={booking.checkOut}
                onChange={(event) =>
                  setBooking((prev) => ({
                    ...prev,
                    checkOut: event.target.value,
                  }))
                }
                className={inputClass}
                type="date"
                required
              />
            </label>
          </div>

          <label className="mt-4 grid gap-2 text-sm font-semibold text-zinc-700">
            Room type
            <select
              value={booking.roomType}
              onChange={(event) =>
                setBooking((prev) => ({
                  ...prev,
                  roomType: event.target.value,
                }))
              }
              className={inputClass}
            >
              {roomTypes.map((room) => (
                <option key={room.name} value={room.name}>
                  {room.name}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-4 grid gap-2 text-sm font-semibold text-zinc-700">
            Special requests
            <textarea
              value={booking.notes}
              onChange={(event) =>
                setBooking((prev) => ({ ...prev, notes: event.target.value }))
              }
              rows={4}
              placeholder="Airport pickup, early breakfast, birthday setup..."
              className={inputClass}
            />
          </label>

          <button
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            type="submit"
          >
            Send booking request
          </button>

          {confirmation ? (
            <p className="mt-4 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm leading-7 text-orange-800">
              {confirmation}
            </p>
          ) : (
            <p className="mt-4 text-sm leading-7 text-zinc-500">
              A short reservation summary will appear here after submission.
            </p>
          )}
        </form>

        <aside className="rounded-[1.75rem] border border-orange-200 bg-orange-50 p-6 shadow-lg shadow-orange-100/60">
          <div className="overflow-hidden rounded-[1.5rem] border border-orange-200 bg-white">
            <img
              src={selectedRoom.image}
              alt={selectedRoom.imageAlt}
              className="h-56 w-full object-cover"
            />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">
            Selected room
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-zinc-900">
            {selectedRoom.name}
          </h3>
          <p className="mt-3 leading-7 text-zinc-600">
            {selectedRoom.description}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4">
              <span className="block text-xs uppercase tracking-[0.2em] text-zinc-500">
                Rate per night
              </span>
              <strong className="mt-2 block text-xl text-orange-600">
                {formatCurrency(selectedRoom.price)}
              </strong>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4">
              <span className="block text-xs uppercase tracking-[0.2em] text-zinc-500">
                Estimated stay
              </span>
              <strong className="mt-2 block text-xl text-zinc-900">
                {nights} night(s)
              </strong>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4">
              <span className="block text-xs uppercase tracking-[0.2em] text-zinc-500">
                Guest total
              </span>
              <strong className="mt-2 block text-xl text-zinc-900">
                {booking.guests}
              </strong>
            </div>
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
              <span className="block text-xs uppercase tracking-[0.2em] text-zinc-500">
                Estimate
              </span>
              <strong className="mt-2 block text-xl text-orange-600">
                {formatCurrency(totalEstimate)}
              </strong>
            </div>
          </div>

          <div className="mt-6 border-t border-zinc-200 pt-5">
            <p className="text-sm uppercase tracking-[0.22em] text-zinc-500">
              Ideal for
            </p>
            <strong className="mt-2 block text-lg text-zinc-900">
              {selectedRoom.idealFor}
            </strong>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-700">
              {selectedRoom.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default BookingPage;
