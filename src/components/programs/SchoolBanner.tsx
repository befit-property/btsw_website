import Link from 'next/link';

export function SchoolBanner() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid items-center gap-6 rounded-3xl bg-forest p-8 md:grid-cols-[1fr_auto] md:p-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-yellow">For schools</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
            Bring this program to your school.
          </h2>
          <p className="mt-3 max-w-xl text-on-dark-muted">
            Turnkey delivery with teacher facilitation, student toolkits and portfolio projects.
          </p>
        </div>
        <Link
          href="/bring-your-school"
          className="justify-self-start rounded-md bg-yellow px-6 py-3.5 font-semibold text-forest transition hover:brightness-95 md:justify-self-end"
        >
          Bring us to your school
        </Link>
      </div>
    </section>
  );
}