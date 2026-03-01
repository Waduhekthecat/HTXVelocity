// src/App.jsx
import React, { useMemo, useState } from "react";
import { styles } from "./styles/styles";

import Header from "./sections/Header";
import Hero from "./sections/Hero";
import FeatureStrip from "./sections/FeatureStrip";
import WhatYouGet from "./sections/WhatYouGet";
import Proof from "./sections/Proof";
import Pricing from "./sections/Pricing";
import Audit from "./sections/Audit";
import FaqSection from "./sections/FaqSection";
import Footer from "./sections/Footer";

// Small hook to make breakpoints reactive (so resize actually re-renders)
function useMediaQuery(query) {
  const get = () =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false;

  const [matches, setMatches] = React.useState(get);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const m = window.matchMedia(query);
    const onChange = () => setMatches(m.matches);

    // set initial value on mount (important)
    setMatches(m.matches);

    if (m.addEventListener) m.addEventListener("change", onChange);
    else m.addListener(onChange);

    return () => {
      if (m.removeEventListener) m.removeEventListener("change", onChange);
      else m.removeListener(onChange);
    };
  }, [query]);

  return matches;
}

export default function App() {
  const YOUR_NAME = "Joshua Darby";
  const YOUR_CITY = "Houston, TX";
  const CALL_PHONE = "713-614-6183";
  const EMAIL_TO = "joshsworkstation@gmail.com";
  const BUSINESS_NAME = "HTX Velocity";

  // ✅ Hero stack breakpoint (you asked for 900px)
  const stackHero = useMediaQuery("(max-width: 900px)");

  const [submitted, setSubmitted] = useState(null);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent("Website Optimization Audit Request");
    const body = encodeURIComponent(
      [
        "Hi Josh,",
        "",
        "I'd like a free 3-minute audit for my website.",
        "",
        submitted
          ? `Industry: ${submitted.industry}
Name: ${submitted.name || "(not provided)"}
Company: ${submitted.company}
Website: ${submitted.website || "(not provided)"}
Phone: ${submitted.phone || "(not provided)"}
Email: ${submitted.email || "(not provided)"}`
          : "",
        "",
        "Thanks!",
      ].join("\n")
    );
    return `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
  }, [submitted, EMAIL_TO]);

  const navItems = [
    { label: "Services", href: "#what-you-get" },
    { label: "Results", href: "#proof" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#audit" },
  ];

  const faqItems = [
    {
      q: "What exactly do you optimize?",
      a: "I improve mobile speed (Core Web Vitals), clean up on-page SEO (titles, headings, internal links), add local + service schema markup, and tighten CTAs so more visitors call or submit a form.",
    },
    {
      q: "Do you redesign websites?",
      a: "Not for this offer. This is a fast optimization sprint. If you later want a redesign, we can scope it separately.",
    },
    {
      q: "How fast is turnaround?",
      a: "Typically 7–10 days depending on the platform (WordPress is usually quickest).",
    },
    {
      q: "What if my site is on WordPress / Wix / Squarespace?",
      a: "WordPress is ideal. Wix/Squarespace can still be improved, but some performance limits are platform-based. I’ll tell you what’s realistic in the free audit.",
    },
    {
      q: "Do you guarantee rankings?",
      a: "No one can honestly guarantee rankings. I do guarantee measurable technical improvement (speed, schema validity, and conversion clarity).",
    },
  ];

  const packageItems = [
    "Mobile speed + Core Web Vitals improvements",
    "Local SEO tune-up (titles, headings, service targeting)",
    "Schema markup (LocalBusiness + Service + FAQ where appropriate)",
    "Conversion improvements (click-to-call, CTAs, form cleanup)",
    "Before/after report with screenshots",
  ];

  const shared = {
    YOUR_NAME,
    YOUR_CITY,
    CALL_PHONE,
    EMAIL_TO,
    BUSINESS_NAME,
  };

  return (
    <div style={styles.page}>
      <Header navItems={navItems} {...shared} />
      <main>
        {/* ✅ Pass stackHero into the hero so it can center the Results card */}
        <Hero {...shared} stackHero={stackHero} />

        <FeatureStrip />
        <WhatYouGet />
        <Proof />
        <Pricing packageItems={packageItems} {...shared} />
        <Audit
          submitted={submitted}
          setSubmitted={setSubmitted}
          mailto={mailto}
          BUSINESS_NAME={BUSINESS_NAME}
        />
        <FaqSection items={faqItems} />
        <Footer {...shared} />
      </main>
    </div>
  );
}