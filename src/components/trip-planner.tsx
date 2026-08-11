"use client";

import { useMemo, useState } from "react";
import { trackMetaEvent } from "@/components/meta-pixel";

type TripType =
  | "airport-pickup"
  | "airport-drop"
  | "local-ride"
  | "family-travel"
  | "outstation"
  | "multi-day";

const tripTypeLabels: Record<TripType, string> = {
  "airport-pickup": "Airport Pickup",
  "airport-drop": "Airport Drop",
  "local-ride": "Local City Ride",
  "family-travel": "Family Travel",
  outstation: "Outstation Trip",
  "multi-day": "Multi-day Trip",
};

const tripTypeHints: Record<TripType, string> = {
  "airport-pickup": "For airport arrival pickup with driver assistance.",
  "airport-drop": "For on-time airport drop from your location.",
  "local-ride": "For point-to-point rides or city travel in Bangalore.",
  "family-travel": "For comfortable travel with family members or elders.",
  outstation: "For one-way or round-trip travel outside the city.",
  "multi-day": "For extended journeys where you need car + driver support.",
};

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999";

function buildMessage(data: {
  tripType: TripType;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  passengers: string;
  tripNotes: string;
}) {
  const label = tripTypeLabels[data.tripType];

  return [
    "Hi, I need trip details for a ride.",
    "",
    `Trip Type: ${label}`,
    `Pickup: ${data.pickup}`,
    `Drop: ${data.drop}`,
    `Date: ${data.date}`,
    `Time: ${data.time}`,
    `Passengers: ${data.passengers}`,
    `Additional Details: ${data.tripNotes || "None"}`,
  ].join("\n");
}

export function TripPlanner() {
  const [tripType, setTripType] = useState<TripType>("airport-pickup");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("");
  const [tripNotes, setTripNotes] = useState("");
  const [showValidation, setShowValidation] = useState(false);

  const message = useMemo(
    () => buildMessage({ tripType, pickup, drop, date, time, passengers, tripNotes }),
    [tripType, pickup, drop, date, time, passengers, tripNotes],
  );

  const isComplete = [pickup, drop, date, time, passengers].every((value) => value.trim().length > 0);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  function handleContinue() {
    if (!isComplete) {
      setShowValidation(true);
      return;
    }

    trackMetaEvent("TripDetailsSubmitted", {
      trip_type: tripTypeLabels[tripType],
      pickup,
      drop,
      passengers,
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="trip-planner" className="rounded-[2rem] border border-white/40 bg-white/92 p-5 shadow-[0_30px_70px_rgba(10,31,45,0.12)] backdrop-blur sm:p-6 md:p-8">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">Trip Planner</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Tell us where you need to go first</h2>
          <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
            This extra step reduces accidental clicks and sends a cleaner, more useful WhatsApp message.
            You get faster replies. We get the right details.
          </p>
        </div>
        <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          Better than a blank WhatsApp open → higher intent, better lead quality.
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {(Object.keys(tripTypeLabels) as TripType[]).map((option) => {
          const active = tripType === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setTripType(option)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-sky-600 bg-sky-600 text-white shadow-lg"
                  : "border-slate-200 bg-white text-slate-900 hover:border-sky-300 hover:bg-sky-50"
              }`}
            >
              <div className="text-base font-semibold">{tripTypeLabels[option]}</div>
              <div className={`mt-2 text-sm leading-6 ${active ? "text-sky-100" : "text-slate-600"}`}>{tripTypeHints[option]}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Pickup location
          <input value={pickup} onChange={(e) => setPickup(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 outline-none ring-0 transition focus:border-sky-500 focus:shadow-[0_0_0_4px_rgba(14,165,233,0.10)]" placeholder="Example: Indiranagar, Bangalore" />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Drop location
          <input value={drop} onChange={(e) => setDrop(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 outline-none transition focus:border-sky-500 focus:shadow-[0_0_0_4px_rgba(14,165,233,0.10)]" placeholder="Example: Kempegowda Airport" />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Date
          <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 outline-none transition focus:border-sky-500 focus:shadow-[0_0_0_4px_rgba(14,165,233,0.10)]" />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Time
          <input value={time} onChange={(e) => setTime(e.target.value)} type="time" className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 outline-none transition focus:border-sky-500 focus:shadow-[0_0_0_4px_rgba(14,165,233,0.10)]" />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Number of passengers
          <input value={passengers} onChange={(e) => setPassengers(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 outline-none transition focus:border-sky-500 focus:shadow-[0_0_0_4px_rgba(14,165,233,0.10)]" placeholder="Example: 4" />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Anything important to know?
          <input value={tripNotes} onChange={(e) => setTripNotes(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 outline-none transition focus:border-sky-500 focus:shadow-[0_0_0_4px_rgba(14,165,233,0.10)]" placeholder="Luggage, child seat, return trip, elder passengers..." />
        </label>
      </div>

      {showValidation && !isComplete ? (
        <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Fill pickup, drop, date, time, and passenger count before continuing to WhatsApp.
        </p>
      ) : null}

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white shadow-[0_20px_50px_rgba(15,23,42,0.28)]">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">WhatsApp preview</p>
          <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-7 text-slate-100">{message}</pre>
        </div>
        <div className="flex flex-col justify-between rounded-[1.5rem] border border-sky-100 bg-sky-50 p-5">
          <div>
            <p className="text-sm font-semibold text-sky-700">Why this page helps</p>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-700">
              <li>• Filters accidental taps before they reach WhatsApp.</li>
              <li>• Gives Meta a stronger signal when people complete the trip step.</li>
              <li>• Sends your team better lead details from the first message.</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={handleContinue}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-4 text-base font-semibold text-white shadow-lg transition hover:bg-emerald-600"
          >
            Continue to WhatsApp with Trip Details
          </button>
        </div>
      </div>
    </section>
  );
}
