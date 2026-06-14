import { useState, useEffect, useRef } from "react";

const BLUE = "#1B4FD8";
const BLUE_DARK = "#1440B3";
const BLUE_LIGHT = "#EEF3FF";
const GOLD = "#F0B429";
const GOLD_DARK = "#D4991A";
const WHITE = "#FFFFFF";
const OFF_WHITE = "#F8FAFF";
const GRAY_LIGHT = "#F1F5F9";
const GRAY = "#94A3B8";
const TEXT = "#0F172A";
const TEXT_MID = "#475569";
const SUCCESS = "#10B981";

// Real teeth whitening & dental Unsplash images
const IMGS = {
  hero: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1400&q=85",
  smile1:
    "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
  smile2:
    "https://images.unsplash.com/photo-1588776814546-1ffbb172fe2c?w=600&q=80",
  smile3:
    "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80",
  dentist:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
  clinic:
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
  before:
    "https://media.istockphoto.com/id/1844583672/photo/asian-female-coffee-teeth-yellow.webp?a=1&b=1&s=612x612&w=0&k=20&c=SZQrUeaZXfzWv81zNAPF9miK7drNCMLKYfnpeeMOK4s=",
  after:
    "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d2hpdGUlMjB0ZWV0aHxlbnwwfHwwfHx8MA%3D%3D",
  led: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80",
  team: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80",
};

function useFadeIn(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, vis] = useFadeIn();
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.85s ease ${delay}s, transform 0.85s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const packages = [
  {
    name: "Express",
    hp: "24%",
    price: "$99",
    orig: "$199",
    badge: null,
    desc: "Quick touch-up. Removes fresh stains.",
    features: [
      "1 Session · ~30 min",
      "24% Hydrogen Peroxide",
      "2–4 shades lighter",
    ],
    highlight: false,
  },
  {
    name: "Regular",
    hp: "32%",
    price: "$249",
    orig: "$299",
    badge: "Most Popular",
    desc: "Two sessions in one visit. First-timers.",
    features: [
      "2 Sessions · ~60 min",
      "32% Hydrogen Peroxide",
      "2–6 shades lighter",
    ],
    highlight: true,
  },
  {
    name: "VIP",
    hp: "38%",
    price: "$399",
    orig: "$479",
    badge: "Best Value",
    desc: "Three sessions + take-home pen.",
    features: [
      "3 Sessions · ~90 min",
      "38% Hydrogen Peroxide",
      "Free Whitening Pen",
    ],
    highlight: false,
  },
  {
    name: "VIP Premium 6mo",
    hp: "38%",
    price: "$549",
    orig: "$599",
    badge: null,
    desc: "3 sessions + 6-month monthly touch-up.",
    features: [
      "3 Sessions in 1 Visit",
      "6-Month Touch-Up Plan",
      "Take-Home Pen",
    ],
    highlight: false,
  },
  {
    name: "After Braces",
    hp: "38%",
    price: "$549",
    orig: "$599",
    badge: "Special",
    desc: "Post-braces stain removal formula.",
    features: [
      "4 Sessions in 1 Visit",
      "Special Braces Formula",
      "Strongest Treatment",
    ],
    highlight: false,
  },
  {
    name: "VIP Premium 12mo",
    hp: "38%",
    price: "$699",
    orig: "$799",
    badge: null,
    desc: "3 sessions + 12-month maintenance plan.",
    features: [
      "3 Sessions in 1 Visit",
      "12-Month Touch-Up Plan",
      "Maximum Results",
    ],
    highlight: false,
  },
];

const steps = [
  {
    icon: "📅",
    num: "01",
    title: "Book Online",
    desc: "Choose your Manhattan location and preferred time. Instant confirmation.",
  },
  {
    icon: "📋",
    num: "02",
    title: "Register",
    desc: "Fill out your form online — zero paperwork when you arrive.",
  },
  {
    icon: "💡",
    num: "03",
    title: "LED Treatment",
    desc: "Relax while our cold LED light activates the whitening gel. Painless.",
  },
  {
    icon: "😁",
    num: "04",
    title: "Leave Glowing",
    desc: "Walk out with a visibly whiter smile — immediate results guaranteed.",
  },
];

const reviews = [
  {
    name: "Sarah M.",
    loc: "New York",
    stars: 5,
    text: "I maintain my white smile using the Magic Pen twice a day. Their home system is identical to the office service. Highly recommend!",
  },
  {
    name: "Stephanie R.",
    loc: "Florida",
    stars: 5,
    text: "I am so happy thanks to Magic Smile. I absolutely loved it. Look at my smile — completely transformed!",
  },
  {
    name: "Brenda K.",
    loc: "Jersey City, NJ",
    stars: 5,
    text: "Professional, pleasant staff, quick procedure. Almost painless with great results. Thank you Magic Smile!",
  },
  {
    name: "Michelle T.",
    loc: "Connecticut",
    stars: 5,
    text: "No sensitivity afterwards — my teeth are still nice and white weeks later. Very friendly staff. Truly impressed.",
  },
];

const faqs = [
  {
    q: "Is teeth whitening safe?",
    a: "Yes! Hydrogen Peroxide-based whitening is clinically proven safe and does not damage enamel. Magic Smile uses a special formula to minimize sensitivity.",
  },
  {
    q: "How long do results last?",
    a: "Results last up to 2 years depending on diet and maintenance. Our Magic Pen home kit significantly extends results.",
  },
  {
    q: "How many shades whiter will I get?",
    a: "Customers typically see 2–8 shades of improvement. Magic Smile guarantees a minimum of 2 shades — the only NYC provider offering this guarantee.",
  },
  {
    q: "How long does the procedure take?",
    a: "Each session is ~30 minutes. Most packages include 2–3 sessions in one visit, so you're typically done within 60–90 minutes.",
  },
  {
    q: "Do you use UV or LED light?",
    a: "We use cold LED light — not UV. UV generates heat and can burn tissue. Our cold LED is safer and equally effective.",
  },
  {
    q: "Can I book online?",
    a: "Yes! All appointments are booked online. Pre-paid appointments must be scheduled this way — we don't book pre-paid over the phone.",
  },
];

const locations = [
  {
    name: "Uptown",
    addr: "1841 Broadway, Suite 220\nNew York NY 10023",
    phone: "(646) 340-5252",
    accent: BLUE,
  },
  {
    name: "Downtown",
    addr: "291 Broadway, Suite 1000\nNew York NY 10007",
    phone: "(646) 490-4323",
    accent: BLUE_DARK,
  },
  {
    name: "Midtown",
    addr: "315 5th Avenue, Suite 703A\nNew York NY 10016",
    phone: "(646) 360-3450",
    accent: "#1E3A8A",
  },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [hovPkg, setHovPkg] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "Midtown",
    service: "Regular — $249",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [counts, setCounts] = useState({
    patients: 0,
    shades: 0,
    locs: 0,
    yrs: 0,
  });
  const [counterStarted, setCounterStarted] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !counterStarted) {
          setCounterStarted(true);
          const targets = { patients: 50000, shades: 8, locs: 3, yrs: 15 };
          let step = 0;
          const total = 60;
          const t = setInterval(() => {
            step++;
            const p = 1 - Math.pow(1 - step / total, 3);
            setCounts({
              patients: Math.round(targets.patients * p),
              shades: Math.round(targets.shades * p),
              locs: Math.round(targets.locs * p),
              yrs: Math.round(targets.yrs * p),
            });
            if (step >= total) clearInterval(t);
          }, 2000 / total);
        }
      },
      { threshold: 0.3 }
    );
    if (counterRef.current) obs.observe(counterRef.current);
    return () => obs.disconnect();
  }, [counterStarted]);

  return (
    <div
      style={{
        fontFamily: "'Inter','Segoe UI',sans-serif",
        background: WHITE,
        color: TEXT,
        margin: 0,
        padding: 0,
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        @keyframes fadeDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(240,180,41,0.4)}50%{box-shadow:0 0 0 12px rgba(240,180,41,0)}}
        @keyframes shimmer{0%{left:-100%}100%{left:200%}}
        .pkg:hover{transform:translateY(-8px)!important;box-shadow:0 24px 48px rgba(27,79,216,0.18)!important}
        .step-card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,0.1)!important}
        .loc-card:hover{border-color:${BLUE}!important;box-shadow:0 8px 32px rgba(27,79,216,0.12)!important}
        input::placeholder,textarea::placeholder{color:rgba(255,255,255,0.35)}
        input:focus,textarea:focus,select:focus{outline:none;border-color:rgba(255,255,255,0.6)!important}
      `}</style>

      {/* ── NAV ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled
            ? "rgba(255,255,255,0.97)"
            : "rgba(255,255,255,0.88)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled
            ? "1px solid #E2E8F0"
            : "1px solid transparent",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.07)" : "none",
          padding: "0 5vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: scrolled ? 60 : 72,
          transition: "all 0.35s ease",
          animation: "fadeDown 0.6s ease",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 38,
              height: 38,
              background: `linear-gradient(135deg,${BLUE},${BLUE_DARK})`,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              boxShadow: `0 4px 12px rgba(27,79,216,0.35)`,
            }}
          >
            ✦
          </div>
          <div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "-0.5px",
                lineHeight: 1.1,
              }}
            >
              Magic<span style={{ color: BLUE }}>Smile</span>
            </div>
            <div
              style={{
                fontSize: 10,
                color: GRAY,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
              }}
            >
              NYC Teeth Whitening
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {["Services", "Pricing", "Locations", "FAQ", "Reviews"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: TEXT_MID,
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = BLUE)}
              onMouseLeave={(e) => (e.target.style.color = TEXT_MID)}
            >
              {l}
            </a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <a href="tel:+16463603450">
            <button
              style={{
                background: "transparent",
                color: BLUE,
                border: `1.5px solid ${BLUE}`,
                padding: "8px 18px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: 8,
                fontFamily: "inherit",
                transition: "all 0.25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = BLUE;
                e.currentTarget.style.color = WHITE;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = BLUE;
              }}
            >
              📞 Call Now
            </button>
          </a>
          <a href="#booking">
            <button
              style={{
                background: BLUE,
                color: WHITE,
                border: "none",
                padding: "8px 22px",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                borderRadius: 8,
                fontFamily: "inherit",
                boxShadow: `0 4px 14px rgba(27,79,216,0.4)`,
                transition: "all 0.25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = BLUE_DARK;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = BLUE;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Book Appointment
            </button>
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          paddingTop: 72,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${IMGS.hero})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
            filter: "brightness(0.28) saturate(0.7)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(130deg, rgba(27,79,216,0.88) 0%, rgba(10,20,60,0.8) 55%, rgba(0,0,0,0.6) 100%)`,
          }}
        />

        {/* floating badge */}
        <div
          style={{
            position: "absolute",
            top: "18%",
            right: "8vw",
            zIndex: 3,
            animation: "float 3.5s ease-in-out infinite",
          }}
        >
          <div
            style={{
              background: GOLD,
              borderRadius: 20,
              padding: "22px 26px",
              textAlign: "center",
              boxShadow: "0 12px 40px rgba(240,180,41,0.45)",
              animation: "pulse 2.5s ease infinite",
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontWeight: 900,
                lineHeight: 1,
                color: TEXT,
              }}
            >
              2–8
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: TEXT,
                marginTop: 4,
              }}
            >
              Shades Whiter
            </div>
            <div
              style={{
                fontSize: 11,
                color: "rgba(15,23,42,0.6)",
                marginTop: 2,
              }}
            >
              Guaranteed ✓
            </div>
          </div>
        </div>

        {/* hero image right */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "40%",
            overflow: "hidden",
            display: "none",
          }}
          className="hero-img-right"
        >
          <img
            src={IMGS.smile1}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.5)",
            }}
          />
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "60px 8vw",
            maxWidth: 700,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(240,180,41,0.12)",
              border: "1px solid rgba(240,180,41,0.35)",
              borderRadius: 24,
              padding: "7px 16px",
              marginBottom: 28,
            }}
          >
            <span style={{ fontSize: 14 }}>⭐</span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: GOLD,
                letterSpacing: "0.5px",
              }}
            >
              NYC's #1 Teeth Whitening · 50,000+ Patients
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(42px,7.5vw,78px)",
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-2.5px",
              color: WHITE,
              marginBottom: 22,
            }}
          >
            Get a Brighter
            <br />
            <span style={{ color: GOLD }}>Smile Today</span>
            <br />
            <span
              style={{
                fontWeight: 300,
                fontSize: "0.62em",
                letterSpacing: "-0.5px",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Starting at just <strong style={{ color: GOLD }}>$99</strong>
            </span>
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.85,
              color: "rgba(255,255,255,0.72)",
              maxWidth: 500,
              marginBottom: 18,
              fontWeight: 300,
            }}
          >
            Professional teeth whitening at 3 Manhattan locations — Downtown,
            Midtown & Uptown. Pain-free, fast results, guaranteed.
          </p>
          <div
            style={{
              display: "flex",
              gap: 24,
              marginBottom: 44,
              flexWrap: "wrap",
            }}
          >
            {[
              "✓ Results in 30 min",
              "✓ 2–8 Shades Lighter",
              "✓ 3 NYC Locations",
              "✓ Guaranteed Results",
            ].map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.82)",
                  fontWeight: 600,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="#booking">
              <button
                style={{
                  background: GOLD,
                  color: TEXT,
                  border: "none",
                  padding: "16px 38px",
                  fontSize: 15,
                  fontWeight: 800,
                  cursor: "pointer",
                  borderRadius: 12,
                  fontFamily: "inherit",
                  boxShadow: "0 8px 32px rgba(240,180,41,0.5)",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = GOLD_DARK;
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = GOLD;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Book Free Consultation →
              </button>
            </a>
            <a href="#pricing">
              <button
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: WHITE,
                  border: "1.5px solid rgba(255,255,255,0.35)",
                  padding: "16px 36px",
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: "pointer",
                  borderRadius: 12,
                  fontFamily: "inherit",
                  backdropFilter: "blur(8px)",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                }}
              >
                View Pricing
              </button>
            </a>
          </div>
        </div>

        {/* scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            color: "rgba(255,255,255,0.4)",
            fontSize: 10,
            letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 1,
              height: 44,
              background: `linear-gradient(to bottom,${GOLD},transparent)`,
            }}
          />
          scroll
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background: BLUE, padding: "12px 0", overflow: "hidden" }}>
        <span
          style={{
            display: "inline-block",
            animation: "marquee 22s linear infinite",
            fontSize: 12,
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: WHITE,
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          {Array(8)
            .fill(
              "✦ PAIN-FREE WHITENING · 3 NYC LOCATIONS · RESULTS IN 30 MIN · 2–8 SHADES WHITER · GUARANTEED RESULTS · STARTING AT $99 · LED TECHNOLOGY · "
            )
            .join("")}
        </span>
      </div>

      {/* ── TRUST / STATS ── */}
      <section
        id="services"
        ref={counterRef}
        style={{ padding: "72px 6vw", background: OFF_WHITE }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
            gap: 16,
          }}
        >
          {[
            {
              num: `${counts.patients.toLocaleString()}+`,
              label: "Happy Patients",
              icon: "😊",
            },
            {
              num: `${counts.shades} Shades`,
              label: "Whiter Guaranteed",
              icon: "✨",
            },
            { num: counts.locs, label: "Manhattan Locations", icon: "📍" },
            { num: `${counts.yrs}+ yrs`, label: "In Business", icon: "🏆" },
          ].map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.08}>
              <div
                style={{
                  background: WHITE,
                  borderRadius: 18,
                  padding: "28px 20px",
                  textAlign: "center",
                  boxShadow: "0 2px 20px rgba(0,0,0,0.055)",
                  border: "1px solid #E2E8F0",
                  transition: "transform 0.25s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-4px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <div style={{ fontSize: 30, marginBottom: 10 }}>{s.icon}</div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: BLUE,
                    letterSpacing: "-1.5px",
                    lineHeight: 1,
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: GRAY,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginTop: 8,
                    fontWeight: 600,
                  }}
                >
                  {s.label}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── SPLIT: IMAGE + INTRO ── */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: 520,
        }}
      >
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img
            src={IMGS.dentist}
            alt="Dental professional"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, transparent 60%, rgba(255,255,255,0.05))",
            }}
          />
        </div>
        <FadeIn
          style={{
            background: BLUE_LIGHT,
            padding: "64px 7vw",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: BLUE,
              marginBottom: 16,
            }}
          >
            Why Magic Smile
          </div>
          <h2
            style={{
              fontSize: "clamp(26px,3.5vw,40px)",
              fontWeight: 800,
              letterSpacing: "-1px",
              color: TEXT,
              marginBottom: 20,
              lineHeight: 1.2,
            }}
          >
            The Only Whitening Clinic with a{" "}
            <span style={{ color: BLUE }}>Results Guarantee</span>
          </h2>
          <p
            style={{
              fontSize: 15,
              color: TEXT_MID,
              lineHeight: 1.85,
              marginBottom: 32,
            }}
          >
            Magic Smile is the only teeth whitening provider in New York City
            that guarantees a minimum of 2 shades improvement — or we treat you
            again for free.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              "Cold LED technology — no UV, no burns, no sensitivity",
              "Professional-grade 38% Hydrogen Peroxide",
              "Walk in, walk out — no appointment needed",
              "3 convenient Manhattan locations",
              "Take-home Magic Pen to maintain results",
            ].map((f) => (
              <div
                key={f}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  fontSize: 14,
                  color: TEXT_MID,
                  fontWeight: 500,
                }}
              >
                <span
                  style={{
                    color: SUCCESS,
                    fontWeight: 800,
                    fontSize: 16,
                    marginTop: 1,
                    flexShrink: 0,
                  }}
                >
                  ✓
                </span>{" "}
                {f}
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: "80px 6vw", background: WHITE }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: BLUE,
                marginBottom: 12,
              }}
            >
              Simple Process
            </div>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,46px)",
                fontWeight: 800,
                letterSpacing: "-1px",
                color: TEXT,
              }}
            >
              How Magic Smile Works
            </h2>
            <p
              style={{
                fontSize: 16,
                color: TEXT_MID,
                maxWidth: 440,
                margin: "12px auto 0",
                lineHeight: 1.7,
              }}
            >
              Professional results in under an hour — no trays, no mess, no
              pain.
            </p>
          </div>
        </FadeIn>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))",
            gap: 20,
          }}
        >
          {steps.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.1}>
              <div
                className="step-card"
                style={{
                  background: GRAY_LIGHT,
                  borderRadius: 18,
                  padding: "28px 22px",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.3s",
                  cursor: "default",
                }}
              >
                <div
                  style={{
                    fontSize: 72,
                    fontWeight: 900,
                    color: "rgba(27,79,216,0.06)",
                    position: "absolute",
                    top: -10,
                    right: 8,
                    lineHeight: 1,
                    fontFamily: "monospace",
                    userSelect: "none",
                  }}
                >
                  {s.num}
                </div>
                <div style={{ fontSize: 34, marginBottom: 14 }}>{s.icon}</div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: TEXT,
                    marginBottom: 8,
                  }}
                >
                  {s.title}
                </div>
                <div
                  style={{ fontSize: 14, color: TEXT_MID, lineHeight: 1.75 }}
                >
                  {s.desc}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── BEFORE / AFTER ── */}
      <section style={{ padding: "80px 6vw", background: BLUE_LIGHT }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: BLUE,
                marginBottom: 12,
              }}
            >
              Real Results
            </div>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,46px)",
                fontWeight: 800,
                letterSpacing: "-1px",
                color: TEXT,
              }}
            >
              See the Difference
            </h2>
            <p style={{ fontSize: 15, color: TEXT_MID, marginTop: 10 }}>
              Actual client results — minimum 2 shades improvement guaranteed.
            </p>
          </div>
        </FadeIn>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              borderRadius: 24,
              overflow: "hidden",
              boxShadow: "0 24px 72px rgba(0,0,0,0.15)",
              gap: 3,
              background: GRAY,
            }}
          >
            <div style={{ position: "relative" }}>
              <img
                src={IMGS.before}
                alt="Before whitening"
                style={{
                  width: "100%",
                  height: 420,
                  objectFit: "cover",
                  display: "block",
                  filter: "saturate(0.5) brightness(0.82)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  left: 18,
                  background: "rgba(0,0,0,0.72)",
                  color: WHITE,
                  padding: "7px 16px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                }}
              >
                BEFORE
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 18,
                  left: 18,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: 13,
                }}
              >
                Stained enamel
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <img
                src={IMGS.after}
                alt="After whitening"
                style={{
                  width: "100%",
                  height: 420,
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  left: 18,
                  background: GOLD,
                  color: TEXT,
                  padding: "7px 16px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                }}
              >
                AFTER ✨
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 18,
                  left: 18,
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                6+ shades whiter
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 32,
              marginTop: 28,
              flexWrap: "wrap",
            }}
          >
            {[
              "2–8 shades improvement",
              "Results last up to 2 years",
              "Minimum 2 shades — guaranteed",
            ].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  fontSize: 14,
                  color: TEXT_MID,
                  fontWeight: 500,
                }}
              >
                <span style={{ color: SUCCESS, fontWeight: 800 }}>✓</span> {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: "80px 6vw", background: WHITE }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: BLUE,
                marginBottom: 12,
              }}
            >
              Transparent Pricing
            </div>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,46px)",
                fontWeight: 800,
                letterSpacing: "-1px",
                color: TEXT,
              }}
            >
              Choose Your Package
            </h2>
            <p
              style={{
                fontSize: 16,
                color: TEXT_MID,
                maxWidth: 440,
                margin: "12px auto 0",
                lineHeight: 1.7,
              }}
            >
              All prices are special online rates. Pay via PayPal for an extra{" "}
              <strong>5% discount</strong>!
            </p>
          </div>
        </FadeIn>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(265px,1fr))",
            gap: 20,
          }}
        >
          {packages.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.07}>
              <div
                className="pkg"
                style={{
                  background: p.highlight ? BLUE : WHITE,
                  border: p.highlight ? "none" : "1.5px solid #E2E8F0",
                  borderRadius: 20,
                  padding: "30px 26px",
                  boxShadow: p.highlight
                    ? "0 20px 56px rgba(27,79,216,0.32)"
                    : "0 2px 16px rgba(0,0,0,0.04)",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={() => setHovPkg(i)}
                onMouseLeave={() => setHovPkg(null)}
              >
                {/* shine effect on highlight */}
                {p.highlight && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      width: "40%",
                      background:
                        "linear-gradient(to right,transparent,rgba(255,255,255,0.07),transparent)",
                      animation: "shimmer 3s ease infinite",
                      left: 0,
                    }}
                  />
                )}
                {p.badge && (
                  <div
                    style={{
                      position: "absolute",
                      top: 18,
                      right: 18,
                      background: GOLD,
                      color: TEXT,
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "4px 11px",
                      borderRadius: 20,
                      letterSpacing: "0.5px",
                    }}
                  >
                    {p.badge}
                  </div>
                )}
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: p.highlight ? "rgba(255,255,255,0.55)" : BLUE,
                    marginBottom: 6,
                  }}
                >
                  {p.hp} Hydrogen Peroxide
                </div>
                <div
                  style={{
                    fontSize: 21,
                    fontWeight: 800,
                    color: p.highlight ? WHITE : TEXT,
                    marginBottom: 8,
                    letterSpacing: "-0.5px",
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: p.highlight ? "rgba(255,255,255,0.65)" : TEXT_MID,
                    lineHeight: 1.65,
                    marginBottom: 22,
                    minHeight: 38,
                  }}
                >
                  {p.desc}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 8,
                    marginBottom: 22,
                  }}
                >
                  <span
                    style={{
                      fontSize: 40,
                      fontWeight: 900,
                      color: p.highlight ? WHITE : TEXT,
                      letterSpacing: "-2px",
                      lineHeight: 1,
                    }}
                  >
                    {p.price}
                  </span>
                  <span
                    style={{
                      fontSize: 14,
                      color: p.highlight ? "rgba(255,255,255,0.4)" : GRAY,
                      textDecoration: "line-through",
                    }}
                  >
                    {p.orig}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 9,
                    marginBottom: 26,
                  }}
                >
                  {p.features.map((f) => (
                    <div
                      key={f}
                      style={{
                        display: "flex",
                        gap: 9,
                        alignItems: "center",
                        fontSize: 13,
                        color: p.highlight
                          ? "rgba(255,255,255,0.85)"
                          : TEXT_MID,
                      }}
                    >
                      <span
                        style={{
                          color: p.highlight ? GOLD : SUCCESS,
                          fontWeight: 800,
                          fontSize: 14,
                        }}
                      >
                        ✓
                      </span>{" "}
                      {f}
                    </div>
                  ))}
                </div>
                <a href="#booking">
                  <button
                    style={{
                      width: "100%",
                      background: p.highlight ? GOLD : "transparent",
                      color: p.highlight ? TEXT : BLUE,
                      border: p.highlight ? "none" : `1.5px solid ${BLUE}`,
                      padding: "12px",
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                      borderRadius: 10,
                      fontFamily: "inherit",
                      transition: "all 0.25s",
                      boxShadow: p.highlight
                        ? "0 4px 16px rgba(240,180,41,0.35)"
                        : "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!p.highlight) {
                        e.currentTarget.style.background = BLUE;
                        e.currentTarget.style.color = WHITE;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!p.highlight) {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color = BLUE;
                      }
                    }}
                  >
                    Book This Package →
                  </button>
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn>
          <div
            style={{
              background: BLUE_LIGHT,
              border: `1px solid ${BLUE}22`,
              borderRadius: 16,
              padding: "20px 26px",
              marginTop: 28,
              display: "flex",
              gap: 14,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <span style={{ fontSize: 24 }}>💳</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: TEXT }}>
                PayPal Discount — Extra 5% Off!
              </div>
              <div style={{ fontSize: 13, color: TEXT_MID, marginTop: 3 }}>
                Pay with PayPal and receive an additional 5% discount on any
                package. Prices do not include tax.
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── CLINIC IMAGE STRIP ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          height: 260,
          overflow: "hidden",
        }}
      >
        {[IMGS.led, IMGS.clinic, IMGS.team].map((img, i) => (
          <div key={i} style={{ position: "relative", overflow: "hidden" }}>
            <img
              src={img}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.5s",
              }}
              onMouseEnter={(e) => (e.target.style.transform = "scale(1.07)")}
              onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(27,79,216,0.25)",
              }}
            />
          </div>
        ))}
      </div>

      {/* ── REVIEWS ── */}
      <section
        id="reviews"
        style={{ padding: "80px 6vw", background: GRAY_LIGHT }}
      >
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: BLUE,
                marginBottom: 12,
              }}
            >
              Testimonials
            </div>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,46px)",
                fontWeight: 800,
                letterSpacing: "-1px",
                color: TEXT,
              }}
            >
              Our Customers Love Us
            </h2>
          </div>
        </FadeIn>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: 20,
          }}
        >
          {reviews.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.1}>
              <div
                style={{
                  background: WHITE,
                  borderRadius: 18,
                  padding: "26px 22px",
                  boxShadow: "0 2px 20px rgba(0,0,0,0.055)",
                  border: "1px solid #E2E8F0",
                  transition: "transform 0.25s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-4px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                  {Array(r.stars)
                    .fill(0)
                    .map((_, j) => (
                      <span key={j} style={{ fontSize: 15, color: GOLD }}>
                        ★
                      </span>
                    ))}
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: TEXT_MID,
                    lineHeight: 1.8,
                    marginBottom: 22,
                    fontStyle: "italic",
                  }}
                >
                  "{r.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      background: `linear-gradient(135deg,${BLUE},${BLUE_DARK})`,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: WHITE,
                      fontWeight: 800,
                      fontSize: 15,
                    }}
                  >
                    {r.name[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: TEXT }}>
                      {r.name}
                    </div>
                    <div style={{ fontSize: 12, color: GRAY }}>{r.loc}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" style={{ padding: "80px 6vw", background: WHITE }}>
        <FadeIn>
          <div style={{ maxWidth: 700, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  color: BLUE,
                  marginBottom: 12,
                }}
              >
                FAQ
              </div>
              <h2
                style={{
                  fontSize: "clamp(28px,4vw,46px)",
                  fontWeight: 800,
                  letterSpacing: "-1px",
                  color: TEXT,
                }}
              >
                Common Questions
              </h2>
            </div>
            {faqs.map((f, i) => (
              <div
                key={i}
                style={{
                  borderBottom: "1px solid #E2E8F0",
                  padding: "18px 0",
                  cursor: "pointer",
                }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 600, color: TEXT }}>
                    {f.q}
                  </span>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      background: openFaq === i ? BLUE : GRAY_LIGHT,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: openFaq === i ? WHITE : TEXT_MID,
                      fontSize: 20,
                      fontWeight: 300,
                      flexShrink: 0,
                      transition: "all 0.25s",
                    }}
                  >
                    {openFaq === i ? "−" : "+"}
                  </div>
                </div>
                {openFaq === i && (
                  <div
                    style={{
                      fontSize: 14,
                      color: TEXT_MID,
                      lineHeight: 1.85,
                      marginTop: 12,
                      paddingRight: 44,
                    }}
                  >
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ── BOOKING FORM ── */}
      <section
        id="booking"
        style={{
          padding: "80px 6vw",
          background: `linear-gradient(135deg,${BLUE} 0%,${BLUE_DARK} 100%)`,
        }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.55)",
                  marginBottom: 12,
                }}
              >
                Book Now
              </div>
              <h2
                style={{
                  fontSize: "clamp(28px,4vw,46px)",
                  fontWeight: 800,
                  letterSpacing: "-1px",
                  color: WHITE,
                }}
              >
                Ready for Your New Smile?
              </h2>
              <p
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,0.65)",
                  marginTop: 10,
                }}
              >
                Fill in your details and we'll confirm your appointment within
                24 hours.
              </p>
            </div>
          </FadeIn>
          {submitted ? (
            <FadeIn>
              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: 24,
                  padding: "56px 32px",
                  textAlign: "center",
                  border: "1px solid rgba(255,255,255,0.18)",
                }}
              >
                <div style={{ fontSize: 60, marginBottom: 18 }}>🎉</div>
                <h3
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: WHITE,
                    marginBottom: 14,
                  }}
                >
                  Appointment Request Sent!
                </h3>
                <p
                  style={{
                    fontSize: 16,
                    color: "rgba(255,255,255,0.7)",
                    lineHeight: 1.75,
                  }}
                >
                  Thank you, {form.name}! We'll confirm your appointment at our{" "}
                  <strong style={{ color: GOLD }}>{form.location}</strong>{" "}
                  location within 24 hours. Check your email for confirmation.
                </p>
              </div>
            </FadeIn>
          ) : (
            <FadeIn delay={0.1}>
              <div
                style={{
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 22,
                  padding: "38px 34px",
                  border: "1px solid rgba(255,255,255,0.14)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                    marginBottom: 16,
                  }}
                >
                  {[
                    {
                      label: "Full Name *",
                      key: "name",
                      type: "text",
                      placeholder: "Your full name",
                    },
                    {
                      label: "Email Address *",
                      key: "email",
                      type: "email",
                      placeholder: "your@email.com",
                    },
                    {
                      label: "Phone Number",
                      key: "phone",
                      type: "tel",
                      placeholder: "(646) 000-0000",
                    },
                  ].map((f) => (
                    <div
                      key={f.key}
                      style={f.key === "phone" ? { gridColumn: "1 / -1" } : {}}
                    >
                      <label
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: "rgba(255,255,255,0.65)",
                          display: "block",
                          marginBottom: 8,
                          letterSpacing: "0.4px",
                        }}
                      >
                        {f.label}
                      </label>
                      <input
                        value={form[f.key]}
                        onChange={(e) =>
                          setForm({ ...form, [f.key]: e.target.value })
                        }
                        type={f.type}
                        placeholder={f.placeholder}
                        style={{
                          width: "100%",
                          padding: "13px 16px",
                          borderRadius: 10,
                          border: "1px solid rgba(255,255,255,0.18)",
                          background: "rgba(255,255,255,0.1)",
                          color: WHITE,
                          fontSize: 14,
                          fontFamily: "inherit",
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <label
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.65)",
                        display: "block",
                        marginBottom: 8,
                      }}
                    >
                      Preferred Location
                    </label>
                    <select
                      value={form.location}
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      style={{
                        width: "100%",
                        padding: "13px 16px",
                        borderRadius: 10,
                        border: "1px solid rgba(255,255,255,0.18)",
                        background: "rgba(27,64,179,0.85)",
                        color: WHITE,
                        fontSize: 14,
                        fontFamily: "inherit",
                      }}
                    >
                      <option>Downtown (291 Broadway)</option>
                      <option>Midtown (315 5th Ave)</option>
                      <option>Uptown (1841 Broadway)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.65)",
                        display: "block",
                        marginBottom: 8,
                      }}
                    >
                      Service Package
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) =>
                        setForm({ ...form, service: e.target.value })
                      }
                      style={{
                        width: "100%",
                        padding: "13px 16px",
                        borderRadius: 10,
                        border: "1px solid rgba(255,255,255,0.18)",
                        background: "rgba(27,64,179,0.85)",
                        color: WHITE,
                        fontSize: 14,
                        fontFamily: "inherit",
                      }}
                    >
                      {packages.map((p) => (
                        <option key={p.name}>
                          {p.name} — {p.price}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div style={{ marginBottom: 26 }}>
                  <label
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.65)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    rows={3}
                    placeholder="Any questions or special requests?"
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: 10,
                      border: "1px solid rgba(255,255,255,0.18)",
                      background: "rgba(255,255,255,0.1)",
                      color: WHITE,
                      fontSize: 14,
                      fontFamily: "inherit",
                      resize: "vertical",
                    }}
                  />
                </div>
                <button
                  onClick={() => {
                    if (form.name && form.email) setSubmitted(true);
                  }}
                  style={{
                    width: "100%",
                    background: GOLD,
                    color: TEXT,
                    border: "none",
                    padding: "16px",
                    fontSize: 16,
                    fontWeight: 800,
                    cursor: "pointer",
                    borderRadius: 12,
                    fontFamily: "inherit",
                    boxShadow: "0 8px 28px rgba(240,180,41,0.45)",
                    transition: "all 0.25s",
                    letterSpacing: "-0.3px",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = GOLD_DARK;
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = GOLD;
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  Book My Appointment →
                </button>
                <p
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.38)",
                    textAlign: "center",
                    marginTop: 14,
                  }}
                >
                  24-hour cancellation policy. Pre-paid appointments must be
                  booked online.
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* ── LOCATIONS ── */}
      <section
        id="locations"
        style={{ padding: "80px 6vw", background: WHITE }}
      >
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: BLUE,
                marginBottom: 12,
              }}
            >
              Find Us
            </div>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,46px)",
                fontWeight: 800,
                letterSpacing: "-1px",
                color: TEXT,
              }}
            >
              3 Manhattan Locations
            </h2>
          </div>
        </FadeIn>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
            gap: 20,
          }}
        >
          {locations.map((loc, i) => (
            <FadeIn key={loc.name} delay={i * 0.1}>
              <div
                className="loc-card"
                style={{
                  background: GRAY_LIGHT,
                  borderRadius: 18,
                  padding: "30px 26px",
                  borderTop: `4px solid ${loc.accent}`,
                  border: `1.5px solid #E2E8F0`,
                  borderTopWidth: 4,
                  borderTopColor: loc.accent,
                  transition: "all 0.3s",
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: loc.accent,
                    marginBottom: 10,
                  }}
                >
                  📍 {loc.name}
                </div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: TEXT,
                    marginBottom: 12,
                    whiteSpace: "pre-line",
                    lineHeight: 1.65,
                  }}
                >
                  {loc.addr}
                </div>
                <a
                  href={`tel:${loc.phone.replace(/\D/g, "")}`}
                  style={{
                    fontSize: 15,
                    color: loc.accent,
                    fontWeight: 700,
                    textDecoration: "none",
                    display: "block",
                    marginBottom: 20,
                  }}
                >
                  {loc.phone}
                </a>
                <a href="#booking">
                  <button
                    style={{
                      background: loc.accent,
                      color: WHITE,
                      border: "none",
                      padding: "11px 22px",
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                      borderRadius: 8,
                      fontFamily: "inherit",
                      transition: "all 0.25s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = `0 6px 20px rgba(27,79,216,0.35)`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    Book at {loc.name} →
                  </button>
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: TEXT, padding: "60px 6vw 32px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 48,
            marginBottom: 48,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  background: `linear-gradient(135deg,${BLUE},${BLUE_DARK})`,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                }}
              >
                ✦
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: WHITE }}>
                Magic<span style={{ color: GOLD }}>Smile</span>
              </div>
            </div>
            <div
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.35)",
                lineHeight: 1.9,
                maxWidth: 250,
              }}
            >
              NYC's professional teeth whitening service. 3 Manhattan locations.
              Pain-free results guaranteed.
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <a
                href="https://www.facebook.com/MagicSmileMidtown/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  padding: "8px 14px",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "rgba(255,255,255,0.45)",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
              >
                📘 Facebook
              </a>

              <a
                href="https://www.instagram.com/magicsmile_nyc/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  padding: "8px 14px",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "rgba(255,255,255,0.45)",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
              >
                📸 Instagram
              </a>
            </div>
          </div>
          {[
            {
              title: "Services",
              links: [
                "Express $99",
                "Regular $249",
                "VIP $399",
                "VIP Premium",
                "After Braces",
                "Family Plan",
              ],
            },
            {
              title: "Company",
              links: [
                "About Us",
                "Locations",
                "Blog",
                "Products",
                "Gift Cards",
                "Specials",
              ],
            },
            {
              title: "Contact",
              links: [
                "(646) 360-3450",
                "(646) 490-4323",
                "(646) 340-5252",
                "315 5th Ave, Midtown",
                "291 Broadway, Downtown",
                "1841 Broadway, Uptown",
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: GOLD,
                  marginBottom: 18,
                }}
              >
                {col.title}
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {col.links.map((l) => (
                  <span
                    key={l}
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.32)",
                      cursor: "pointer",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.color = "rgba(255,255,255,0.7)")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.color = "rgba(255,255,255,0.32)")
                    }
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.18)" }}>
            © 2025 Magic Smile – NYC Teeth Whitening. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((l) => (
              <span
                key={l}
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.18)",
                  cursor: "pointer",
                }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
