import Image from "next/image";
import { SiteLogo } from "@/components/site-logo";
import { TripPlanner } from "@/components/trip-planner";

const serviceCards = [
  {
    title: "Airport Pickup & Drop",
    description:
      "On-time airport travel for departures, arrivals, family pickups, and important business rides.",
    image: "/images/airport-pickup-drop.png",
  },
  {
    title: "Local City & Family Rides",
    description:
      "Smooth travel across Bangalore for office rides, family outings, elder travel, temple visits, and daily movement.",
    image: "/images/family-travel.png",
  },
  {
    title: "Outstation & Multi-day Travel",
    description:
      "Reliable car + driver support for one-way rides, return trips, pilgrimages, and extended travel across Tamil Nadu.",
    image: "/images/outstation-trips.png",
  },
];

const trustPills = [
  "24/7 booking support",
  "Bangalore airport + city rides",
  "Tamil Nadu outstation travel",
  "Structured WhatsApp booking",
];

const reasons = [
  {
    title: "Less accidental traffic",
    description:
      "Visitors choose their trip first, so weaker clicks get filtered before they reach WhatsApp.",
  },
  {
    title: "Faster quote process",
    description:
      "Your team receives pickup, drop, time, passenger count, and trip type in the very first message.",
  },
  {
    title: "Better Meta learning",
    description:
      "Meta Pixel can optimize around real trip-intent actions, not just random taps on an ad.",
  },
];

const processSteps = [
  "Select the trip type that matches the customer’s need.",
  "Add pickup, drop, date, time, and passengers.",
  "Open WhatsApp with a ready-made structured enquiry.",
];

const faqs = [
  {
    question: "What kind of trips can I book?",
    answer:
      "Airport rides, local city travel, family transport, outstation journeys, and multi-day car + driver bookings.",
  },
  {
    question: "Is this service available only in Bangalore?",
    answer:
      "The service covers Bangalore for local and airport rides, and also supports outstation travel across Tamil Nadu.",
  },
  {
    question: "How will I get a response?",
    answer:
      "Once you submit your trip details, WhatsApp opens with a ready enquiry message so the team can reply faster with availability and pricing.",
  },
];

export default function Home() {
  return (
    <main className="pb-28 lg:pb-16">
      <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8 lg:pt-8">
        <header className="sticky top-4 z-40 rounded-[1.75rem] border border-white/60 bg-white/82 px-4 py-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SiteLogo />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 md:flex">
                <a href="#services" className="transition hover:text-slate-950">
                  Services
                </a>
                <a href="#why-us" className="transition hover:text-slate-950">
                  Why Us
                </a>
                <a href="#trip-planner" className="transition hover:text-slate-950">
                  Book Now
                </a>
              </nav>
              <a
                href="#trip-planner"
                className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#0ea5e9_0%,#14b8a6_100%)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(14,165,233,0.22)] transition hover:brightness-105"
              >
                Plan Your Trip
              </a>
            </div>
          </div>
        </header>

        <section className="grid items-center gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Trusted travel support for airport, city, family, and outstation rides
            </div>

            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              A cleaner, faster way to book car + driver service on WhatsApp.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Bhuvaneswari Tours and Travels helps customers move from ad click to real enquiry with less confusion,
              better trip details, and a more professional booking flow.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {trustPills.map((pill) => (
                <div
                  key={pill}
                  className="rounded-full border border-sky-100 bg-white/90 px-4 py-2 text-sm font-medium text-sky-900 shadow-sm"
                >
                  {pill}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#trip-planner"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-4 text-base font-semibold text-white transition hover:bg-slate-800"
              >
                Check Availability on WhatsApp
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-[0_16px_36px_rgba(15,23,42,0.05)]">
                <div className="text-2xl font-semibold text-slate-950">24/7</div>
                <div className="mt-1 text-sm leading-6 text-slate-600">Trip support for important bookings</div>
              </div>
              <div className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-[0_16px_36px_rgba(15,23,42,0.05)]">
                <div className="text-2xl font-semibold text-slate-950">2 Regions</div>
                <div className="mt-1 text-sm leading-6 text-slate-600">Bangalore city rides + Tamil Nadu outstation routes</div>
              </div>
              <div className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-[0_16px_36px_rgba(15,23,42,0.05)]">
                <div className="text-2xl font-semibold text-slate-950">1 Message</div>
                <div className="mt-1 text-sm leading-6 text-slate-600">Structured WhatsApp enquiry from the first click</div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/20 shadow-[0_30px_60px_rgba(14,165,233,0.20)]">
              <Image
                src="/images/private-driver.png"
                alt="Private car with driver service"
                width={1200}
                height={1200}
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-[1.75rem] bg-[linear-gradient(160deg,#0f766e_0%,#0ea5e9_58%,#d9f4ff_100%)] p-5 text-white shadow-[0_24px_50px_rgba(14,165,233,0.22)]">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-100">What this website fixes</p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-sky-50">
                  <li>• Stops random ad taps from going straight into a dead-end chat.</li>
                  <li>• Makes the visitor commit by choosing a trip and filling details.</li>
                  <li>• Helps the business receive more useful, higher-intent enquiries.</li>
                </ul>
              </div>
              <div className="rounded-[1.75rem] border border-white/70 bg-white/92 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Best for this client</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Ideal for airport rides, planned local bookings, family transport, outstation trips, and multi-day travel where trust matters more than a casual tap.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-6 lg:py-10">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">Services</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Travel options designed around real customer intent
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              The page is built to make people identify the ride they actually want before they move to WhatsApp.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {serviceCards.map((card) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/92 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
              >
                <div className="relative h-56 w-full overflow-hidden bg-slate-100 sm:h-64">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.image} alt={card.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-950">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="why-us" className="py-6 lg:py-10">
          <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] border border-white/65 bg-white/92 p-6 shadow-[0_20px_44px_rgba(15,23,42,0.06)] sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">Why this website works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                The website becomes a filter, not just a pretty middle step.
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Your current direct-to-WhatsApp ad flow allows too many accidental or weak clicks. This redesigned page gives the business a cleaner system to capture intent before the customer enters chat.
              </p>
              <div className="mt-6 space-y-4">
                {processSteps.map((step, index) => (
                  <div key={step} className="flex gap-4 rounded-[1.25rem] bg-slate-50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-7 text-slate-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
              {reasons.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[1.75rem] border border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(240,249,255,0.95)_100%)] p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
                >
                  <div className="h-11 w-11 rounded-2xl bg-[linear-gradient(145deg,#0ea5e9_0%,#14b8a6_100%)]" />
                  <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TripPlanner />

        <section className="py-8 lg:py-10">
          <div className="rounded-[2rem] bg-slate-950 px-6 py-8 text-white shadow-[0_26px_60px_rgba(15,23,42,0.22)] sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">FAQ</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Helpful answers before the customer even opens WhatsApp
                </h2>
                <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
                  A production-ready client page should answer the main trust and booking questions quickly, especially on mobile.
                </p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq) => (
                  <article key={faq.question} className="rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                    <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
        <a
          href="#trip-planner"
          className="flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#0ea5e9_0%,#14b8a6_100%)] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(14,165,233,0.22)]"
        >
          Plan Trip on WhatsApp
        </a>
      </div>
    </main>
  );
}
