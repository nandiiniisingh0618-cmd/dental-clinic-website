import { FormEvent, useEffect, useState } from "react";

const clinicImage =
  "https://images.unsplash.com/photo-1629909613638-0e4a1fad8f81?auto=format&fit=crop&w=1600&q=85";
const dentistImage =
  "https://images.unsplash.com/photo-1685022036259-04cf91a89af1?auto=format&fit=crop&w=1200&q=85";
const beforeImage =
  "https://images.unsplash.com/photo-1663182234283-28941e7612da?auto=format&fit=crop&w=1400&q=85";
const afterImage =
  "https://images.unsplash.com/photo-1660732205495-f65510d8180e?auto=format&fit=crop&w=1400&q=85";

type Service = {
  title: string;
  short: string;
  detail: string;
  duration: string;
  index: string;
};

const services: Service[] = [
  {
    index: "01",
    title: "General & Preventive",
    short: "Exams, hygiene and proactive care.",
    detail:
      "A complete oral health review, gentle cleaning and a practical prevention plan built around you.",
    duration: "45–60 min",
  },
  {
    index: "02",
    title: "Cosmetic & Veneers",
    short: "Subtle refinement, never overdone.",
    detail:
      "Digital smile planning and minimally invasive restorations designed to preserve your natural character.",
    duration: "60–90 min",
  },
  {
    index: "03",
    title: "Dental Implants",
    short: "Precise, durable tooth replacement.",
    detail:
      "3D-guided planning creates a calm, predictable route from consultation to your final restoration.",
    duration: "75–120 min",
  },
  {
    index: "04",
    title: "Clear Aligners",
    short: "Quietly straighten your smile.",
    detail:
      "A scan-led treatment plan with discreet aligners, clear milestones and regular digital progress checks.",
    duration: "30–45 min",
  },
];

const faqs = [
  {
    q: "I feel anxious about dental treatment. Can you help?",
    a: "Yes. We plan around your comfort, explain each step before we begin, and can pause at any time. Your first visit can simply be a conversation.",
  },
  {
    q: "Do you offer same-day emergency visits?",
    a: "We reserve a limited number of urgent appointments each day. Call the clinic and our team will help identify the earliest appropriate slot.",
  },
  {
    q: "What happens at a first appointment?",
    a: "We listen to your goals, complete a gentle assessment and scan if needed, then share clear options and costs before any treatment is booked.",
  },
  {
    q: "Can I spread the cost of treatment?",
    a: "Flexible payment options may be available depending on your care plan. Our coordinator will explain the choices with no pressure.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function BookingDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(services[0].title);
  const [slot, setSlot] = useState("Tue 18 · 09:30");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setConfirmed(true);
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setConfirmed(false);
    }, 350);
  };

  return (
    <div className={`drawer-shell ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <button
        className="drawer-backdrop"
        onClick={resetAndClose}
        aria-label="Close appointment booking"
      />
      <aside
        className="booking-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <div className="drawer-top">
          <span className="eyebrow">Appointment request</span>
          <button className="close-button" onClick={resetAndClose} aria-label="Close">
            ×
          </button>
        </div>

        {confirmed ? (
          <div className="confirmation">
            <div className="confirm-mark">✓</div>
            <p className="eyebrow">Request received</p>
            <h2 id="booking-title">You’re all set.</h2>
            <p>
              We’ve noted <strong>{service}</strong> for <strong>{slot}</strong>. Our care
              coordinator will confirm shortly.
            </p>
            <button className="button button-blue" onClick={resetAndClose}>
              Done <ArrowIcon />
            </button>
          </div>
        ) : (
          <>
            <h2 id="booking-title">Book calm, precise care.</h2>
            <div className="stepper" aria-label={`Step ${step} of 3`}>
              {[1, 2, 3].map((item) => (
                <div className={item <= step ? "active" : ""} key={item}>
                  <span>0{item}</span>
                  <i />
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="booking-step">
                <p className="step-label">01 / Select service</p>
                <div className="choice-list">
                  {services.map((item) => (
                    <button
                      key={item.title}
                      className={service === item.title ? "selected" : ""}
                      onClick={() => setService(item.title)}
                    >
                      <span>{item.title}</span>
                      <i>{service === item.title ? "●" : "○"}</i>
                    </button>
                  ))}
                </div>
                <button className="button button-blue button-full" onClick={() => setStep(2)}>
                  Choose a time <ArrowIcon />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="booking-step">
                <p className="step-label">02 / Choose date & time</p>
                <div className="date-row">
                  {["Tue 18", "Wed 19", "Thu 20"].map((date) => (
                    <button
                      key={date}
                      className={slot.startsWith(date) ? "selected" : ""}
                      onClick={() => setSlot(`${date} · 09:30`)}
                    >
                      <b>{date.split(" ")[0]}</b>
                      <span>{date.split(" ")[1]}</span>
                    </button>
                  ))}
                </div>
                <div className="time-grid">
                  {["09:30", "11:00", "14:30", "16:00"].map((time) => (
                    <button
                      key={time}
                      className={slot.endsWith(time) ? "selected" : ""}
                      onClick={() => setSlot(`${slot.split(" · ")[0]} · ${time}`)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                <div className="step-actions">
                  <button className="button button-outline" onClick={() => setStep(1)}>
                    Back
                  </button>
                  <button className="button button-blue" onClick={() => setStep(3)}>
                    Your details <ArrowIcon />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form className="booking-step" onSubmit={submit}>
                <p className="step-label">03 / Patient details</p>
                <label>
                  Full name
                  <input required name="name" placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input required type="email" name="email" placeholder="you@example.com" />
                </label>
                <label>
                  Phone
                  <input required type="tel" name="phone" placeholder="+1 555 000 0000" />
                </label>
                <div className="booking-summary">
                  <span>{service}</span>
                  <strong>{slot}</strong>
                </div>
                <div className="step-actions">
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </button>
                  <button className="button button-blue" type="submit">
                    Confirm request <ArrowIcon />
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </aside>
    </div>
  );
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [comparison, setComparison] = useState(52);
  const [openFaq, setOpenFaq] = useState(0);

  const openBooking = () => setBookingOpen(true);

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="wordmark" href="#top" aria-label="Aura Dental home">
          <span className="logo-mark">A</span>
          <span>AURA DENTAL</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#technology">Technology</a>
          <a href="#specialists">Specialists</a>
          <a href="#faq">FAQ</a>
        </nav>
        <button className="button button-blue nav-cta" onClick={openBooking}>
          Book appointment <ArrowIcon />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span>Independent dental studio</span>
              <span>City centre</span>
            </div>
            <div>
              <h1>
                Precision dentistry.
                <br />
                <span>Zero anxiety.</span>
              </h1>
              <p className="hero-intro">
                Advanced care, thoughtfully delivered. A calmer experience built around clarity,
                comfort and you.
              </p>
              <div className="hero-actions">
                <button className="button button-blue" onClick={openBooking}>
                  Book appointment <ArrowIcon />
                </button>
                <a className="button button-outline" href="#services">
                  View services <ArrowIcon />
                </a>
              </div>
            </div>
            <p className="hero-note">New patients welcome · Emergency appointments available</p>
          </div>
          <div className="hero-visual">
            <img src={clinicImage} alt="Bright, modern dental treatment room" />
            <div className="image-overlay" />
            <div className="visual-label">
              <span>01</span>
              <p>
                Designed for
                <br />
                easier visits
              </p>
            </div>
            <div className="blue-block">
              <span>Calm by design</span>
              <strong>CARE WITHOUT THE CLINICAL FEEL.</strong>
            </div>
          </div>
        </section>

        <section className="metrics" aria-label="Clinic highlights">
          <div>
            <strong>15+</strong>
            <span>Years clinical excellence</span>
          </div>
          <div>
            <strong>4.9</strong>
            <span>Verified patient rating</span>
          </div>
          <div>
            <strong>Daily</strong>
            <span>Same-day emergency slots</span>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading">
            <div>
              <span className="eyebrow">01 / Treatments</span>
              <h2>
                Focused care.
                <br />
                No guesswork.
              </h2>
            </div>
            <p>
              Four core pathways, one exacting standard. Select a service to see what to expect from
              your visit.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <button
                className={`service-card ${activeService === index ? "active" : ""}`}
                key={service.title}
                onClick={() => setActiveService(index)}
                aria-expanded={activeService === index}
              >
                <span className="service-index">{service.index}</span>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <span className="circle-arrow">
                  <ArrowIcon />
                </span>
              </button>
            ))}
          </div>
          <div className="service-detail" aria-live="polite">
            <div>
              <span className="eyebrow">Selected / {services[activeService].index}</span>
              <h3>{services[activeService].title}</h3>
            </div>
            <p>{services[activeService].detail}</p>
            <div className="duration">
              <span>Expected visit</span>
              <strong>{services[activeService].duration}</strong>
            </div>
          </div>
        </section>

        <section className="technology-section" id="technology">
          <div className="tech-heading">
            <span className="eyebrow eyebrow-dark">02 / Technology & comfort</span>
            <h2>
              Less friction.
              <br />
              More certainty.
            </h2>
            <p>
              Digital precision means fewer surprises, more comfortable appointments and treatment
              you can understand.
            </p>
          </div>
          <div className="tech-list">
            {[
              [
                "01",
                "3D intraoral scanning",
                "No impression trays. A precise digital model in minutes.",
              ],
              [
                "02",
                "Laser dentistry",
                "Targeted treatment designed for greater comfort and cleaner healing.",
              ],
              [
                "03",
                "Guided biofilm therapy",
                "A gentle, systematic approach to modern professional cleaning.",
              ],
            ].map(([number, title, copy]) => (
              <article key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section dentist-section" id="specialists">
          <div className="dentist-image">
            <img src={dentistImage} alt="Dentist in a modern treatment room" />
            <div className="portrait-label">Clinical lead / General & cosmetic dentistry</div>
          </div>
          <div className="dentist-copy">
            <span className="eyebrow">03 / Your clinician</span>
            <h2>
              Expert hands.
              <br />A human approach.
            </h2>
            <blockquote>
              “Good dentistry starts with listening. You should understand every choice and feel in
              control of every visit.”
            </blockquote>
            <div className="doctor-name">
              <div>
                <strong>Dr. Maya Bennett</strong>
                <span>DDS · Clinical Lead</span>
              </div>
              <p>
                Focused on minimally invasive care, digital treatment planning and helping nervous
                patients feel at ease.
              </p>
            </div>
          </div>
        </section>

        <section className="section comparison-section">
          <div className="section-heading comparison-heading">
            <div>
              <span className="eyebrow">04 / Results</span>
              <h2>
                Change you can
                <br />
                still recognise.
              </h2>
            </div>
            <p>
              Natural proportion, considered detail. Drag to compare a representative smile
              refinement.
            </p>
          </div>
          <div className="comparison">
            <img src={beforeImage} alt="Smile before treatment" />
            <div className="after-image" style={{ width: `${comparison}%` }}>
              <img src={afterImage} alt="Smile after treatment" />
            </div>
            <div className="compare-line" style={{ left: `${comparison}%` }}>
              <span>↔</span>
            </div>
            <div className="compare-labels">
              <span>Before</span>
              <span>After</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={comparison}
              onChange={(event) => setComparison(Number(event.target.value))}
              aria-label="Drag to compare before and after"
            />
          </div>
          <p className="result-note">
            Individual results vary. Images are illustrative of treatment outcomes.
          </p>
        </section>

        <section className="booking-banner">
          <div>
            <span className="eyebrow eyebrow-dark">Start with a conversation</span>
            <h2>Ready when you are.</h2>
          </div>
          <p>
            Tell us what you need. We’ll find the right appointment and make the next step feel
            straightforward.
          </p>
          <button className="button button-white" onClick={openBooking}>
            Request an appointment <ArrowIcon />
          </button>
        </section>

        <section className="section faq-section" id="faq">
          <div className="faq-intro">
            <span className="eyebrow">05 / FAQ</span>
            <h2>
              Clear answers.
              <br />
              Before you ask.
            </h2>
            <p>Still unsure? Call us and speak directly with our care team.</p>
            <a href="tel:+15550142020">+1 (555) 014-2020</a>
          </div>
          <div className="accordion">
            {faqs.map((faq, index) => (
              <article className={openFaq === index ? "open" : ""} key={faq.q}>
                <button
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.q}</span>
                  <i>{openFaq === index ? "−" : "+"}</i>
                </button>
                <div className="answer">
                  <p>{faq.a}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <a className="wordmark wordmark-light" href="#top">
              <span className="logo-mark">A</span>
              <span>AURA DENTAL</span>
            </a>
            <p>
              Modern dentistry.
              <br />
              Made more human.
            </p>
          </div>
          <div className="footer-details">
            <div>
              <span>Visit</span>
              <p>
                110 Mercer Street
                <br />
                City Centre, NY 10012
              </p>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer">
                Get directions ↗
              </a>
            </div>
            <div>
              <span>Contact</span>
              <a href="tel:+15550142020">+1 (555) 014-2020</a>
              <a href="mailto:hello@auradental.example">hello@auradental.example</a>
            </div>
            <div>
              <span>Hours</span>
              <p>
                Mon–Fri / 8–6
                <br />
                Saturday / 9–2
                <br />
                Sunday / Closed
              </p>
            </div>
          </div>
          <a
            className="map-placeholder"
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Open Aura Dental in maps"
          >
            <div className="map-grid" />
            <span>
              AURA
              <br />
              DENTAL
            </span>
            <i>＋</i>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Aura Dental Studio</span>
          <div>
            <a href="#top">Privacy</a>
            <a href="#top">Accessibility</a>
          </div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <BookingDrawer open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
