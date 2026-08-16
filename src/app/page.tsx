import Image from "next/image";
import { MobileNavigation } from "@/components/mobile-navigation";
import { SiteLogo } from "@/components/site-logo";
import { TripPlanner } from "@/components/trip-planner";

const services = [
  {
    code: "KIA",
    title: "Airport pickup & drop",
    description:
      "Pre-book your ride to or from Kempegowda International Airport, including early departures and late arrivals.",
    detail: "Hosur · Attibele · Electronic City · Bangalore",
  },
  {
    code: "LOC",
    title: "Local car with driver",
    description:
      "For appointments, office visits, family functions, hospital trips, shopping, or a full day with several stops.",
    detail: "Point-to-point · Hourly · Full day",
  },
  {
    code: "OUT",
    title: "Outstation travel",
    description:
      "Plan a one-way, return, pilgrimage, or multi-day trip with the same car and driver across the journey.",
    detail: "Tamil Nadu · Karnataka · Beyond",
  },
];

const routeGroups = [
  {
    label: "Pickup belt",
    places: ["Hosur", "Attibele", "Chandapura", "Electronic City", "Bangalore"],
  },
  {
    label: "Popular enquiries",
    places: ["KIA Airport", "Chennai", "Salem", "Coimbatore", "Tirupati", "Mysuru"],
  },
];

const faqs = [
  {
    question: "Can you pick me up from Hosur or Bangalore?",
    answer:
      "Yes. Share your exact pickup and drop points in the quote form. We handle enquiries from Hosur, the NH 44 corridor, and Bangalore for airport, local, and outstation trips.",
  },
  {
    question: "Can I book a very early airport drop or late pickup?",
    answer:
      "Yes. Add the flight timing and luggage details in your notes. Advance booking gives the team time to confirm the pickup plan and suitable vehicle.",
  },
  {
    question: "How is the fare decided?",
    answer:
      "It depends on the route, trip type, vehicle, timing, and number of days. We share the fare details—and clarify items such as tolls or parking—before you confirm.",
  },
  {
    question: "Can I travel with children, elders, or extra luggage?",
    answer:
      "Of course. Mention the number of travellers, luggage, and any comfort needs so we can check a vehicle that suits the group.",
  },
  {
    question: "Do you take one-way and multi-day bookings?",
    answer:
      "Yes. Choose Outstation in the quote form and tell us whether you need a one-way ride, return journey, planned stops, or a car and driver for several days.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10.5 4.5 16 10l-5.5 5.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 10.5 3.5 3.5L16 5.5" />
    </svg>
  );
}

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21 16-8-4V5.5a2 2 0 0 0-4 0V12l-6 4v2l6-2v3l-2 1.5V22l4-1 4 1v-1.5L13 19v-3l8 2v-2Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.2-4.3a8.5 8.5 0 1 1 15.8-4.4Z" />
      <path d="M8.2 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.7.8c-.2.2-.1.4 0 .6.8 1.4 1.9 2.5 3.4 3.2.3.1.5.1.7-.1l.9-1.1c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .3-.2 1.5-1.1 2.1-.6.4-1.4.7-2.3.4-1.1-.3-2.5-.8-4.2-2.3-1.4-1.3-2.4-2.8-2.7-3.9-.3-.9 0-1.9.6-2.5Z" />
    </svg>
  );
}

export default function Home() {
  const whatsappNumber = (process.env.WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hi Bhuvaneswari Tours & Travels, I would like to check fare and availability for a trip.",
      )}`
    : "#trip-planner";

  return (
    <main>
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#top" className="brand-link" aria-label="Bhuvaneswari Tours and Travels home">
            <SiteLogo />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#services">Trips</a>
            <a href="#coverage">Coverage</a>
            <a href="#faq">Questions</a>
          </nav>
          <a className="button button-small button-dark" href="#trip-planner">
            Check your trip <ArrowIcon />
          </a>
          <MobileNavigation
            whatsappUrl={whatsappUrl}
            whatsappEnabled={Boolean(whatsappNumber)}
          />
        </div>
      </header>

      <section className="hero" id="top">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="route-eyebrow">
              <span className="route-shield">NH 44</span>
              Car + driver service
            </p>
            <h1>
              Bangalore <span aria-hidden="true">↔</span> Hosur rides,
              <em> planned before you leave.</em>
            </h1>
            <p className="hero-summary">
              Airport runs, local bookings, and outstation trips with your route, timing, vehicle, and fare discussed on WhatsApp before you confirm.
            </p>
            <div className="hero-actions">
              <a className="button button-yellow" href="#trip-planner">
                Check fare &amp; availability <ArrowIcon />
              </a>
              <a className="text-link" href="#services">
                See trip options <span aria-hidden="true">↓</span>
              </a>
            </div>
            <ul className="hero-assurances" aria-label="Booking benefits">
              <li><CheckIcon /> No payment to enquire</li>
              <li><CheckIcon /> Details stay on WhatsApp</li>
              <li><CheckIcon /> Confirm only after the quote</li>
            </ul>
          </div>

          <div className="route-card" aria-label="Bangalore to Hosur service corridor">
            <div className="route-card-topline">
              <span>Service corridor</span>
              <span className="status"><i /> Taking enquiries</span>
            </div>
            <div className="route-map">
              <div className="map-line" aria-hidden="true">
                <span className="map-line-progress" />
              </div>
              <div className="map-stop map-stop-airport">
                <span className="map-dot map-dot-featured"><PlaneIcon /></span>
                <div>
                  <small>Airport</small>
                  <strong>KIA / Devanahalli</strong>
                </div>
              </div>
              <div className="map-stop">
                <span className="map-dot" />
                <div>
                  <small>City</small>
                  <strong>Bangalore</strong>
                </div>
              </div>
              <div className="map-stop">
                <span className="map-dot" />
                <div>
                  <small>South Bangalore</small>
                  <strong>Electronic City</strong>
                </div>
              </div>
              <div className="map-stop">
                <span className="map-dot" />
                <div>
                  <small>Border town</small>
                  <strong>Hosur</strong>
                </div>
              </div>
            </div>
            <div className="route-photo">
              <Image
                src="/images/private-driver.png"
                alt="A pre-booked car and driver ready for a passenger"
                fill
                priority
                sizes="(max-width: 900px) 92vw, 42vw"
                className="route-photo-image"
              />
              <div className="photo-caption">
                <span>Next step</span>
                <strong>Share route → receive quote → confirm ride</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="service-ticker" aria-label="Available trip types">
        <div className="ticker-track">
          <span>Airport transfer</span><i />
          <span>Local booking</span><i />
          <span>Outstation ride</span><i />
          <span>Family travel</span><i />
          <span>Multi-day trip</span>
        </div>
      </div>

      <section className="section section-scenarios">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <p className="kicker">For trips that need a little planning</p>
              <h2>Not every ride fits a last-minute app booking.</h2>
            </div>
            <p>
              When the timing, luggage, passengers, or route matters, it helps to speak with the same travel team before the car reaches your door.
            </p>
          </div>
          <div className="scenario-grid">
            <article className="scenario scenario-yellow">
              <span className="scenario-time">03:30</span>
              <p className="scenario-label">Early airport drop</p>
              <h3>A flight time you cannot leave to chance.</h3>
              <p>Share the reporting time, pickup, terminal, travellers, and luggage in advance.</p>
            </article>
            <article className="scenario scenario-blue">
              <span className="scenario-symbol" aria-hidden="true">4 + bags</span>
              <p className="scenario-label">Family travel</p>
              <h3>Enough room should be part of the plan.</h3>
              <p>Tell us about children, elders, luggage, and stops before choosing the vehicle.</p>
            </article>
            <article className="scenario scenario-light">
              <span className="scenario-symbol" aria-hidden="true">A → B → C</span>
              <p className="scenario-label">Outstation journey</p>
              <h3>One route. More than one stop.</h3>
              <p>Plan a one-way, return, pilgrimage, or multi-day journey without rebuilding the trip each day.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="shell services-layout">
          <div className="services-intro">
            <p className="kicker kicker-on-dark">Choose your trip</p>
            <h2>One local team for the road ahead.</h2>
            <p>
              Start with the trip type. We will use your route and passenger details to check the right option.
            </p>
            <div className="services-photo">
              <Image
                src="/images/airport-pickup-drop.png"
                alt="Driver helping a passenger with luggage at the airport"
                fill
                sizes="(max-width: 900px) 92vw, 38vw"
                className="services-photo-image"
              />
              <span>Airport to doorstep</span>
            </div>
          </div>
          <div className="services-list">
            {services.map((service) => (
              <article className="service-row" key={service.code}>
                <span className="service-code">{service.code}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-detail">{service.detail}</span>
                </div>
                <a href="#trip-planner" aria-label={`Check availability for ${service.title}`}>
                  <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section coverage-section" id="coverage">
        <div className="shell coverage-grid">
          <div className="coverage-copy">
            <p className="kicker">Your side of the city line</p>
            <h2>Built for the Bangalore–Hosur travel belt.</h2>
            <p>
              From a home pickup in Hosur to a flight at KIA, or a family trip starting in Bangalore, send the full route once and let us check it.
            </p>
            <a className="button button-dark" href="#trip-planner">
              Ask about my route <ArrowIcon />
            </a>
          </div>
          <div className="coverage-board">
            <div className="coverage-board-header">
              <span>Route board</span>
              <span>KA ⇄ TN</span>
            </div>
            {routeGroups.map((group) => (
              <div className="route-group" key={group.label}>
                <p>{group.label}</p>
                <div>
                  {group.places.map((place) => <span key={place}>{place}</span>)}
                </div>
              </div>
            ))}
            <p className="board-note">Your destination is not listed? Send it anyway.</p>
          </div>
        </div>
      </section>

      <section className="planner-wrap">
        <div className="shell">
          <TripPlanner whatsappNumber={whatsappNumber} />
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="shell faq-grid">
          <div className="faq-intro">
            <p className="kicker">Before you send</p>
            <h2>Good questions make for smoother trips.</h2>
            <p>Still unsure? Put the detail in your trip note. A real conversation can handle the rest.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question}>
                <summary>
                  <span className="faq-number">0{index + 1}</span>
                  <span>{faq.question}</span>
                  <i aria-hidden="true">+</i>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="shell final-cta-inner">
          <div>
            <p className="kicker kicker-on-dark">Have a date in mind?</p>
            <h2>Let’s put the trip on the road.</h2>
          </div>
          <a className="button button-yellow" href="#trip-planner">
            Check fare &amp; availability <ArrowIcon />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div>
            <SiteLogo />
            <p>Private car and driver enquiries for Bangalore, Hosur, airport, local, and outstation travel.</p>
          </div>
          <div className="footer-links">
            <a href="#services">Trip options</a>
            <a href="#coverage">Coverage</a>
            <a href="#faq">Questions</a>
            <a href="#trip-planner">Get a quote</a>
          </div>
          <p className="copyright">© {new Date().getFullYear()} Bhuvaneswari Tours &amp; Travels</p>
        </div>
      </footer>

      {whatsappNumber ? (
        <a
          className="whatsapp-float"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Bhuvaneswari Tours and Travels on WhatsApp"
          title="Chat on WhatsApp"
        >
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
      ) : null}
    </main>
  );
}
