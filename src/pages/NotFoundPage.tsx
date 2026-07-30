import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <main className="mx-auto w-[min(1180px,calc(100%-32px))] py-16 sm:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">404</p>
        <h2 className="mt-3 text-3xl font-semibold text-zinc-900 sm:text-4xl">
          This page drifted away from Halcho.
        </h2>
        <p className="mt-4 text-zinc-600 leading-7">
          Return to the hotel home page and continue your booking.
        </p>
      </div>

      <div className="mt-8">
        <Link
          className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          to="/"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
