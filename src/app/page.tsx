import { TripPlanner } from "@/components/trip-planner";

const serviceCards = [
  {
    title: "Airport Pickup & Drop",
    description: "For early flights, late arrivals, and planned airport travel without cancellation stress.",
  },
  {
    title: "Local City Rides",
    description: "For point-to-point travel across Bangalore with a cleaner, more reliable booking experience.",
  },
  {
    title: "Family Travel",
    description: "For family outings, elder travel, temple visits, and comfortable rides with peace of mind.",
  },
  {
    title: "Outstation & Multi-day Trips",
    description: "For longer journeys where you want one car, one driver, and dependable support throughout the trip.",
  },
];

const trustPoints = [
  "24/7 car + driver support",
  "Bangalore city rides and airport travel",
  "Outstation trips across Tamil Nadu",
  "Clear WhatsApp booking flow",
];

export default function Home() {
  return (
    <main className="pb-20">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pt-8 md:px-10 lg:px-12">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-white/50 bg-white/75 px-6 py-5 shadow-[0_20px_50px_rgba(15,23,42,0.07)] backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">Bhuvaneswari Tours and Travels</p>
            <p className="mt-2 text-sm text-slate-600">Private car + driver service for Bangalore and Tamil Nadu</p>
          </div>
          <a
            href="#trip-planner"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Plan Your Trip
          </a>
        </header>

        <section className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              24/7 booking support for planned travel
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 md:text-6xl">
              One reliable car + driver service for every important journey.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              Book airport rides, local city travel, family transport, outstation journeys, and multi-day trips with a service that feels organized from the first click.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {trustPoints.map((point) => (
                <div key={point} className="rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-900">
                  {point}
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#trip-planner"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-7 py-4 text-base font-semibold text-white shadow-[0_18px_35px_rgba(16,185,129,0.28)] transition hover:bg-emerald-600"
              >
                Check Availability on WhatsApp
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
              >
                See Trip Options
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_14px_30px_rgba(15,23,42,0.05)]">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700">Why this page is different</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Instead of sending random taps straight into a blank WhatsApp chat, this page collects trip details first so the customer arrives with real intent and a useful message.
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_14px_30px_rgba(15,23,42,0.05)]">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700">Better Meta signal</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Add your Meta Pixel ID and optimize for people who actually complete the trip form and continue to WhatsApp — not just accidental clicks.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2.25rem] border border-white/60 bg-[linear-gradient(160deg,#0f766e_0%,#0ea5e9_55%,#e0f2fe_100%)] p-6 text-white shadow-[0_30px_60px_rgba(14,165,233,0.22)]">
            <div className="rounded-[1.85rem] bg-slate-950/18 p-6 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-100">High-intent lead flow</p>
              <div className="mt-6 space-y-4 text-base leading-7 text-sky-50">
                <div className="rounded-2xl bg-white/10 px-4 py-3">1. Visitor selects trip type and travel details</div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">2. Website prepares a structured WhatsApp message</div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">3. Team receives clearer, more qualified enquiries</div>
              </div>
              <div className="mt-8 rounded-[1.75rem] bg-white p-5 text-slate-900 shadow-xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Best fit for this business</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Airport transfers, family trips, outstation rides, and planned city travel — where trust matters more than a cheap random click.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-6 md:py-10">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">Services</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
              Built for real travel needs — not just random taxi clicks
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              The copy and layout are tuned to make the visitor identify their actual trip need, then move into a stronger WhatsApp conversion path.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {serviceCards.map((card) => (
              <article key={card.title} className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
                <div className="h-11 w-11 rounded-2xl bg-[linear-gradient(160deg,#0ea5e9_0%,#14b8a6_100%)]" />
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <TripPlanner />

        <section className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">Speed</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">Faster first reply</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">The team gets pickup, drop, date, time, and passenger count in the first message itself.</p>
          </article>
          <article className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">Signal quality</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">Less accidental traffic</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">People need to choose their trip type before opening WhatsApp, which filters weaker taps.</p>
          </article>
          <article className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">Optimization</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">Ready for Meta Pixel</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Track real trip-intent completions and build better remarketing audiences later.</p>
          </article>
        </section>
      </section>
    </main>
  );
}
