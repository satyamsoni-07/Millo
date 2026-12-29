import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found — Millo (मिलो)"
        description="The page you requested could not be found."
      />
      <section className="mx-auto flex min-h-[72vh] max-w-3xl flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8F5137]">
          Error 404
        </p>
        <h1 className="mt-4 font-serif text-6xl text-[#1C3126] sm:text-7xl">
          Table Not Found
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C564D]">
          The page you are looking for has moved or does not exist. Let us guide you back to
          Millo’s dining room.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#1C3126] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F8F4EC] transition-colors hover:bg-[#8F5137]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return Home
          </Link>
          <Link
            to="/menu"
            className="border border-[#1C3126] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C3126] transition-colors hover:bg-[#1C3126] hover:text-[#F8F4EC]"
          >
            Explore Menu
          </Link>
        </div>
      </section>
    </>
  );
}
