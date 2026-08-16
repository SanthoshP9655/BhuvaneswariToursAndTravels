"use client";

import { FormEvent, useMemo, useState } from "react";
import { trackMetaStandardEvent } from "@/components/meta-pixel";

type TripType = "airport" | "local" | "outstation" | "multi-day";

const tripTypeLabels: Record<TripType, string> = {
  airport: "Airport transfer",
  local: "Local booking",
  outstation: "Outstation ride",
  "multi-day": "Multi-day trip",
};

const tripTypeHints: Record<TripType, string> = {
  airport: "Pickup or drop at KIA",
  local: "Point-to-point or full day",
  outstation: "One-way or return",
  "multi-day": "Car + driver for several days",
};

function buildMessage(data: {
  tripType: TripType;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  passengers: string;
  tripNotes: string;
}) {
  return [
    "Hi Bhuvaneswari Tours & Travels, I would like to check fare and availability.",
    "",
    `Ride: ${tripTypeLabels[data.tripType]}`,
    `From: ${data.pickup}`,
    `To: ${data.drop}`,
    `When: ${data.date} at ${data.time}`,
    `Travellers: ${data.passengers}`,
    `Trip notes: ${data.tripNotes || "None"}`,
    "",
    "Please share a suitable vehicle, fare details, and the next booking step.",
  ].join("\n");
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10.5 4.5 16 10l-5.5 5.5" />
    </svg>
  );
}

export function TripPlanner({ whatsappNumber }: { whatsappNumber: string }) {
  const sanitizedWhatsAppNumber = whatsappNumber.replace(/\D/g, "");
  const [tripType, setTripType] = useState<TripType>("airport");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("");
  const [tripNotes, setTripNotes] = useState("");
  const [showValidation, setShowValidation] = useState(false);
  const [configurationError, setConfigurationError] = useState(false);

  const message = useMemo(
    () => buildMessage({ tripType, pickup, drop, date, time, passengers, tripNotes }),
    [tripType, pickup, drop, date, time, passengers, tripNotes],
  );

  const isComplete = [pickup, drop, date, time, passengers].every(
    (value) => value.trim().length > 0,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isComplete) {
      setShowValidation(true);
      setConfigurationError(false);
      return;
    }

    if (!sanitizedWhatsAppNumber) {
      setConfigurationError(true);
      return;
    }

    trackMetaStandardEvent("Lead", {
      content_name: "Trip quote enquiry",
      content_category: tripTypeLabels[tripType],
    });

    const whatsappUrl = `https://wa.me/${sanitizedWhatsAppNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="trip-planner" className="trip-planner" aria-labelledby="planner-title">
      <div className="planner-intro">
        <p className="planner-step">Trip check · about 1 minute</p>
        <h2 className="planner-title" id="planner-title">Your trip, in one message.</h2>
        <p>
          Add the details that affect the ride. WhatsApp opens with everything ready, so the conversation can start with availability and fare—not repeated questions.
        </p>
        <ul className="planner-promise">
          <li>No online payment at this step</li>
          <li>You review the WhatsApp message before sending</li>
          <li>Booking happens only after you confirm</li>
        </ul>
      </div>

      <form className="planner-form" onSubmit={handleSubmit} noValidate>
        <fieldset className="trip-type-fieldset">
          <legend>1. What kind of trip is this?</legend>
          <div className="trip-type-grid">
            {(Object.keys(tripTypeLabels) as TripType[]).map((option) => (
              <button
                className="trip-type-button"
                key={option}
                type="button"
                aria-pressed={tripType === option}
                onClick={() => setTripType(option)}
              >
                <strong>{tripTypeLabels[option]}</strong>
                <span>{tripTypeHints[option]}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="field-grid">
          <label className="form-field">
            <span className="form-label">2. Pickup</span>
            <input
              name="pickup"
              value={pickup}
              onChange={(event) => setPickup(event.target.value)}
              placeholder="Hosur, Electronic City..."
              required
            />
          </label>

          <label className="form-field">
            <span className="form-label">3. Destination</span>
            <input
              name="destination"
              value={drop}
              onChange={(event) => setDrop(event.target.value)}
              placeholder="KIA Airport, Chennai..."
              required
            />
          </label>

          <div className="form-field">
            <span className="form-label">4. Date &amp; pickup time</span>
            <div className="field-pair">
              <input
                aria-label="Travel date"
                name="date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
              />
              <input
                aria-label="Pickup time"
                name="time"
                type="time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                required
              />
            </div>
          </div>

          <label className="form-field">
            <span className="form-label">5. Number of travellers</span>
            <input
              name="passengers"
              type="number"
              min="1"
              max="30"
              inputMode="numeric"
              value={passengers}
              onChange={(event) => setPassengers(event.target.value)}
              placeholder="Example: 4"
              required
            />
          </label>

          <label className="form-field form-field-wide">
            <span className="form-label">6. Trip notes <small>(optional)</small></span>
            <textarea
              name="notes"
              value={tripNotes}
              onChange={(event) => setTripNotes(event.target.value)}
              placeholder="Return plan, luggage, children, elders, extra stops, flight number..."
            />
          </label>
        </div>

        {showValidation && !isComplete ? (
          <p className="form-alert" role="alert">
            Add your pickup, destination, date, time, and traveller count to continue.
          </p>
        ) : null}

        {configurationError ? (
          <p className="form-alert" role="alert">
            WhatsApp booking is being set up. Please try again shortly.
          </p>
        ) : null}

        <div className="planner-submit-row">
          <p>Your details are only used to create the WhatsApp enquiry on this device.</p>
          <button className="button whatsapp-button" type="submit">
            Send trip details on WhatsApp <ArrowIcon />
          </button>
        </div>
      </form>
    </section>
  );
}
