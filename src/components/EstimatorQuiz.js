"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { brand } from "@/lib/brand";
import useLeadForm from "./useLeadForm";
import TurnstileWidget, { turnstileConfigured } from "./TurnstileWidget";
import { ESTIMATOR_SHOW_PRICES, estimateForTier } from "@/lib/estimatorPricing";
import {
  isValidUsZip,
  isInServiceArea,
  isFake555Phone,
  hasTemplateTokens,
  OUT_OF_AREA_MSG,
  INVALID_ZIP_MSG,
} from "@/lib/leadValidation";

// Roofle-style step-by-step estimator:
//  1 address (+ satellite view / roof-size reading when available)
//  2 what's going on   3 roof age   4 stories/steepness   5 current material
//  6 good/better/best   7 insurance   8 timing   9 name/phone/email
//  10 summary -> submit
// Submits through the same useLeadForm hook as the plain QuoteForm, so the
// /api/leads payload shape, Turnstile and honeypot are unchanged. Answers go
// into "message" as readable text. Prices stay hidden unless
// ESTIMATOR_SHOW_PRICES is turned on in src/lib/estimatorPricing.js.

const QUESTIONS = [
  {
    id: "issue",
    q: "What's going on with your roof?",
    help: "Pick the one that fits best.",
    opts: [
      { v: "leak", t: "It's leaking right now", icon: "💧" },
      { v: "storm", t: "Storm or hail damage", icon: "⛈️" },
      { v: "worn", t: "Old or worn roof", icon: "🏚️" },
      { v: "sale", t: "Buying or selling a home", icon: "🔑" },
      { v: "new", t: "New construction", icon: "🏗️" },
      { v: "gutters", t: "Gutters", icon: "🌧️" },
      { v: "unsure", t: "Not sure", icon: "❓" },
    ],
  },
  {
    id: "age",
    q: "About how old is the roof?",
    opts: [
      { v: "u10", t: "Less than 10 years" },
      { v: "10to20", t: "10–20 years" },
      { v: "o20", t: "More than 20 years" },
      { v: "na", t: "Not built yet" },
      { v: "unknown", t: "Not sure" },
    ],
  },
  {
    id: "pitch",
    q: "How many stories, and how steep is it?",
    opts: [
      { v: "1low", t: "1 story, easy slope" },
      { v: "1steep", t: "1 story, steep" },
      { v: "2plus", t: "2 or more stories" },
      { v: "unknown", t: "Not sure" },
    ],
  },
  {
    id: "material",
    q: "What's on the roof now?",
    opts: [
      { v: "asphalt", t: "Asphalt shingles" },
      { v: "metal", t: "Metal" },
      { v: "other", t: "Tile, flat, or other" },
      { v: "na", t: "Nothing yet (new build)" },
      { v: "unknown", t: "Not sure" },
    ],
  },
  {
    id: "tier",
    q: "Which roof option interests you?",
    help: "Not sure? Pick that and we'll walk you through the options at the inspection.",
    tiers: true,
    opts: [
      {
        v: "good",
        t: "Good",
        name: "Standard architectural asphalt",
        feats: ["Dimensional asphalt shingles", "Underlayment, flashing, and ridge as scoped"],
      },
      {
        v: "better",
        t: "Better",
        name: "Upgraded Owens Corning system",
        feats: [
          "Owens Corning shingle system with matching components, when it fits your house",
          "Installed as an Owens Corning Contractor Rewards member",
        ],
      },
      {
        v: "best",
        t: "Best",
        name: "Metal roofing",
        feats: ["Metal panels", "Different edge, ridge, and flashing details than shingles"],
      },
      { v: "unsure", t: "Not sure yet", name: "Help me compare", feats: [] },
    ],
  },
  {
    id: "insurance",
    q: "Is an insurance claim involved?",
    help: "Whether a claim is approved depends on your policy and your insurance company.",
    opts: [
      { v: "yes", t: "Yes" },
      { v: "no", t: "No" },
      { v: "unknown", t: "Not sure" },
    ],
  },
  {
    id: "timing",
    q: "When would you like this done?",
    opts: [
      { v: "urgent", t: "Urgent / leaking now" },
      { v: "week", t: "Within a week" },
      { v: "month", t: "This month" },
      { v: "exploring", t: "Just exploring" },
    ],
  },
];

const ADDRESS_STEP = 0;
const Q_OFFSET = 1; // QUESTIONS[i] is shown at step i + 1
const CONTACT_STEP = QUESTIONS.length + 1;
const RESULT_STEP = QUESTIONS.length + 2;
const TOTAL = QUESTIONS.length + 2; // address + questions + contact

const TIMING_LABEL = {
  urgent: "Urgent / leaking now",
  week: "Within a week",
  month: "This month",
  exploring: "Just exploring",
};

function labelOf(stepId, value) {
  const s = QUESTIONS.find((x) => x.id === stepId);
  const o = s && s.opts.find((x) => x.v === value);
  if (!o) return "";
  return o.name && o.v !== "unsure" ? o.t + " – " + o.name : o.t;
}

function serviceFor(a) {
  switch (a.issue) {
    case "leak":
    case "storm":
      return "Roof Repair";
    case "worn":
      return "Roof Replacement";
    case "new":
      return "New Construction";
    case "gutters":
      return "Gutter Repair";
    default:
      return "Not sure yet";
  }
}

function pathFor(a) {
  if (a.issue === "leak") {
    return {
      tag: "Leak check first",
      body: "We'll start by finding where the water is getting in. If the problem is a boot, flashing, or a small area, a repair may be the right fix. If the damage is widespread, we'll explain why.",
    };
  }
  if (a.issue === "gutters") {
    return {
      tag: "Gutter inspection",
      body: "We'll check the gutters, downspouts, and where they meet the roof edge, then tell you whether a repair or a replacement makes sense.",
    };
  }
  if (a.issue === "new") {
    return {
      tag: "New roof plan",
      body: "We'll go over the plans or the structure, the roof layout, and the materials you want, then put the scope in writing.",
    };
  }
  if (a.issue === "storm") {
    return {
      tag: "Storm damage inspection",
      body: "We'll look for hail hits, lifted or missing shingles, and damage to flashing and vents, then tell you plainly whether a repair or a replacement fits what we find.",
    };
  }
  if (a.issue === "worn" || a.age === "o20") {
    return {
      tag: "Repair or replacement review",
      body: "On an older or worn roof, we'll check how much of the roof is affected. If wear is widespread or patches keep adding up, replacement is often the cleaner route. If the problem is limited, a repair may do.",
    };
  }
  if (a.issue === "sale") {
    return {
      tag: "Roof condition check",
      body: "We'll inspect the roof and put its condition in writing, including anything a buyer, seller, or inspector is likely to ask about.",
    };
  }
  return {
    tag: "Full roof check",
    body: "We'll inspect the whole roof and tell you plainly whether a repair or a replacement fits what we find.",
  };
}

function checksFor(a) {
  const list = [];
  if (a.issue === "gutters") {
    list.push("Gutters, downspouts, hangers, and the roof edge");
    list.push("Signs of water getting behind the gutters or under the roof edge");
  }
  if (a.issue === "new") {
    list.push("Roof layout, pitch, and measurements");
    list.push("Underlayment, flashing, and ventilation plan");
  } else {
    list.push(
      a.issue === "storm"
        ? "Shingles for hail hits, cracks, bruising, and wind lift"
        : "Shingles or roof covering for wear, cracks, and missing pieces"
    );
    list.push("Flashing, pipe boots, vents, and other spots where water gets in");
    if (a.issue === "leak") list.push("Where the leak shows inside, traced back to the roof");
    list.push("How many layers are on the roof (the building code limit is 2 layers)");
    list.push("Decking condition, pitch, and safe access");
  }
  if (a.insurance === "yes" || a.insurance === "unknown" || a.issue === "storm") {
    list.push("Photos of any storm damage we find, which you can share with your insurance company");
  }
  return list;
}

function roofLine(m) {
  if (m && m.status === "done" && m.roof && m.roof.areaSqFt) {
    const r = m.roof;
    return (
      "Satellite roof reading: about " +
      r.areaSqFt.toLocaleString("en-US") +
      " sq ft (" +
      r.squares +
      " squares)" +
      (r.pitchDegrees != null ? ", main pitch about " + r.pitchDegrees + "°" : "") +
      " (confirmed on site)"
    );
  }
  return "Roof size: we'll measure on site";
}

function buildMessage(a, notes, m, c) {
  const lines = [
    "Estimator quiz answers:",
    "Property: " + [c.address, c.city, c.zip].filter(Boolean).join(", "),
    roofLine(m),
    "What's going on: " + (labelOf("issue", a.issue) || "(not answered)"),
    "Roof age: " + (labelOf("age", a.age) || "(not answered)"),
    "Stories / steepness: " + (labelOf("pitch", a.pitch) || "(not answered)"),
    "Current material: " + (labelOf("material", a.material) || "(not answered)"),
    "Roof option: " + (labelOf("tier", a.tier) || "(not answered)"),
    "Insurance claim involved: " + (labelOf("insurance", a.insurance) || "(not answered)"),
    "Timing: " + (labelOf("timing", a.timing) || "(not answered)"),
    "Path shown: " + pathFor(a).tag,
  ];
  if (notes && notes.trim()) lines.push("Notes: " + notes.trim());
  return lines.join("\n").slice(0, 1000);
}

const EMPTY_CONTACT = { fullName: "", phone: "", email: "", address: "", city: "", zip: "", notes: "" };

export default function EstimatorQuiz() {
  const rootRef = useRef(null);
  const headingRef = useRef(null);
  const widgetRef = useRef(null);
  const [step, setStep] = useState(ADDRESS_STEP);
  const [answers, setAnswers] = useState({});
  const [contact, setContact] = useState(EMPTY_CONTACT);
  const [measure, setMeasure] = useState({ status: "idle" });
  const [imgOk, setImgOk] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetSignal, setResetSignal] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [stepError, setStepError] = useState("");
  const [localErrors, setLocalErrors] = useState({});
  const movedRef = useRef(false);
  const lookupKey = useRef("");

  useEffect(() => {
    const shell = rootRef.current && rootRef.current.closest(".estx-shell");
    if (shell) shell.classList.add("estx-ready");
  }, []);

  useEffect(() => {
    if (!movedRef.current) return;
    if (headingRef.current) headingRef.current.focus({ preventScroll: true });
    const shell = rootRef.current;
    if (shell) {
      const top = shell.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    }
  }, [step]);

  const validate = useCallback((fd, extras = {}) => {
    const errs = {};
    const g = (k) => fd.get(k)?.toString()?.trim() || "";
    const name = g("fullName"), phone = g("phone"), email = g("email");
    const address = g("address"), city = g("city"), zip = g("zip");
    if (!name) errs.fullName = "Please enter your name";
    if (!phone) errs.phone = "Please enter your phone number";
    else if (!/^[\d\s\-\(\)\+]{7,}$/.test(phone)) errs.phone = "Please enter a valid phone number";
    else if (isFake555Phone(phone)) errs.phone = "Please enter a real phone number";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email address";
    if (!address || address.length < 5) errs.address = "Please enter your property street address";
    if (!city) errs.city = "Please enter your city";
    if (!zip) errs.zip = "Please enter your ZIP code";
    else if (!isValidUsZip(zip)) errs.zip = INVALID_ZIP_MSG;
    else if (!isInServiceArea(zip)) errs.zip = OUT_OF_AREA_MSG;
    if (hasTemplateTokens(name, phone, email, address, city, zip, g("message"))) {
      errs._form = "Please check your information and try again.";
    }
    if (turnstileConfigured() && !extras.turnstileToken) {
      errs._form = "Please complete the security check below.";
    }
    return errs;
  }, []);

  const { status, msg, errors, submit, clearError } = useLeadForm({
    source: "Estimator Page",
    validate,
  });

  const go = (n) => {
    movedRef.current = true;
    setStepError("");
    setStep(n);
  };

  const fdFrom = (obj) => {
    const fd = new FormData();
    Object.entries(obj).forEach(([k, v]) => fd.set(k, v));
    return fd;
  };

  const addressErrors = () => {
    const e = validate(fdFrom({ ...contact, fullName: "Placeholder", phone: "4702360142" }), { turnstileToken: "skip" });
    const out = {};
    ["address", "city", "zip"].forEach((k) => { if (e[k]) out[k] = e[k]; });
    return out;
  };

  const lookupRoof = async () => {
    const key = [contact.address, contact.city, contact.zip].join("|").toLowerCase();
    if (lookupKey.current === key && measure.status !== "idle") return;
    lookupKey.current = key;
    setImgOk(true);
    setMeasure({ status: "loading" });
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 9000);
      const qs = new URLSearchParams({ address: contact.address, city: contact.city, zip: contact.zip });
      const res = await fetch("/api/roof-measure?" + qs.toString(), { signal: ctl.signal });
      clearTimeout(t);
      const data = res.ok ? await res.json().catch(() => null) : null;
      if (data && data.ok) setMeasure({ status: "done", ...data });
      else setMeasure({ status: "unavailable", reason: (data && data.reason) || "unavailable" });
    } catch {
      setMeasure({ status: "unavailable", reason: "unavailable" });
    }
  };

  const nextFromAddress = () => {
    const e = addressErrors();
    if (Object.keys(e).length) {
      setLocalErrors(e);
      setStepError("Please fix the highlighted fields.");
      return;
    }
    setLocalErrors({});
    lookupRoof();
    go(1);
  };

  const choose = (q, value) => {
    const next = { ...answers, [q.id]: value };
    if (q.id === "issue" && value === "leak" && !answers.timing) next.timing = "urgent";
    setAnswers(next);
    setStepError("");
  };

  const nextFromQuestion = (qi) => {
    const q = QUESTIONS[qi];
    if (!answers[q.id]) {
      setStepError("Please pick an answer to continue.");
      return;
    }
    go(step + 1);
  };

  const contactErrors = () => validate(fdFrom(contact), { turnstileToken: "skip" });

  const nextFromContact = () => {
    const e = contactErrors();
    if (Object.keys(e).length) {
      setStepError("Please fix the highlighted fields.");
      setLocalErrors(e);
      return;
    }
    setLocalErrors({});
    go(RESULT_STEP);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (step !== RESULT_STEP) return;
    const fd = new FormData();
    fd.set("fullName", contact.fullName);
    fd.set("phone", contact.phone);
    fd.set("email", contact.email);
    fd.set("address", contact.address);
    fd.set("city", contact.city);
    fd.set("zip", contact.zip);
    fd.set("service", serviceFor(answers));
    fd.set("howSoon", TIMING_LABEL[answers.timing] || "");
    fd.set("message", buildMessage(answers, contact.notes, measure, contact));
    fd.set("_honeypot", honeypot);
    let token = turnstileToken;
    if (turnstileConfigured() && widgetRef.current) {
      if (!token) setVerifying(true);
      try {
        token = await widgetRef.current.getToken();
      } finally {
        setVerifying(false);
      }
    }
    const ok = await submit(fd, { turnstileToken: token });
    setTurnstileToken("");
    setResetSignal((n) => n + 1);
    if (!ok) {
      const ce = contactErrors();
      if (ce.address || ce.city || ce.zip) {
        setLocalErrors(ce);
        go(ADDRESS_STEP);
      } else if (ce.fullName || ce.phone || ce.email) {
        setLocalErrors(ce);
        go(CONTACT_STEP);
      }
    }
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={"estx-" + name}>{label}</label>
      <input
        id={"estx-" + name}
        name={name}
        value={contact[name]}
        onChange={(ev) => {
          setContact({ ...contact, [name]: ev.target.value });
          clearError(name);
          setLocalErrors((p) => {
            if (!p[name]) return p;
            const n = { ...p };
            delete n[name];
            return n;
          });
        }}
        className={localErrors[name] || errors[name] ? "err" : ""}
        aria-invalid={localErrors[name] || errors[name] ? "true" : "false"}
        aria-describedby={"estx-" + name + "-error"}
        {...props}
      />
      <span className="field-error" id={"estx-" + name + "-error"} role="alert">
        {localErrors[name] || errors[name] || ""}
      </span>
    </div>
  );

  const pct = status === "ok" ? 100 : Math.round((Math.min(step, TOTAL) / TOTAL) * 100);
  const path = pathFor(answers);
  const isLeak = answers.issue === "leak";
  const qi = step - Q_OFFSET;
  const measured = measure.status === "done" && measure.roof && measure.roof.areaSqFt;
  const price = ESTIMATOR_SHOW_PRICES && measured ? estimateForTier(answers.tier, measure.roof.squares, answers) : null;

  const roofPanel = (
    <div className="estx-roof" aria-live="polite">
      {measure.status === "loading" && <p className="estx-roof-msg">Looking up your roof…</p>}
      {measure.status === "done" && measure.satelliteUrl && imgOk && (
        <figure className="estx-sat">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={measure.satelliteUrl}
            alt={"Satellite view of " + (measure.formattedAddress || "your property")}
            width={640}
            height={400}
            onError={() => setImgOk(false)}
          />
          <figcaption>Satellite imagery © Google</figcaption>
        </figure>
      )}
      {measured ? (
        <dl className="estx-roof-stats">
          <div>
            <dt>Roof size (satellite reading)</dt>
            <dd>about {measure.roof.areaSqFt.toLocaleString("en-US")} sq ft</dd>
          </div>
          <div>
            <dt>Squares</dt>
            <dd>{measure.roof.squares}</dd>
          </div>
          {measure.roof.pitchDegrees != null && (
            <div>
              <dt>Main pitch</dt>
              <dd>about {measure.roof.pitchDegrees}°</dd>
            </div>
          )}
        </dl>
      ) : measure.status !== "loading" ? (
        <p className="estx-roof-msg">
          <strong>We&apos;ll measure your roof on site.</strong> Your free inspection includes measuring the roof, so nothing is guessed here.
        </p>
      ) : null}
      {measured && <p className="estx-roof-fine">Satellite reading. We confirm the size when we measure on site.</p>}
    </div>
  );

  return (
    <div className="estx" ref={rootRef}>
      {status === "ok" ? (
        <div className="estx-card estx-done" role="status" aria-live="polite">
          <div className="estx-check" aria-hidden="true">✓</div>
          <h2>Request received</h2>
          <p>{msg}</p>
          <p className="estx-muted">
            Need us sooner? Call <a href={"tel:" + brand.phone}>{brand.phone}</a>.
          </p>
        </div>
      ) : (
        <form
          className="estx-card"
          onKeyDown={(e) => {
            // Enter in a text field moves to the next step instead of doing nothing.
            if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "radio") {
              e.preventDefault();
              if (step === ADDRESS_STEP) nextFromAddress();
              else if (step === CONTACT_STEP) nextFromContact();
            }
          }}
          onSubmit={(e) => {
            if (step !== RESULT_STEP) {
              e.preventDefault();
              return;
            }
            onSubmit(e);
          }}
          noValidate
          aria-labelledby="estx-title"
        >
          <div className="estx-top">
            <p className="estx-kicker" id="estx-title">Free roof estimate · about 1 minute</p>
            <p className="estx-count">
              {step < RESULT_STEP ? "Step " + (step + 1) + " of " + TOTAL : "Your summary"}
            </p>
          </div>
          <div
            className="estx-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={TOTAL}
            aria-valuenow={Math.min(step, TOTAL)}
            aria-label="Estimate progress"
          >
            <span style={{ width: pct + "%" }} />
          </div>

          {step === ADDRESS_STEP && (
            <div className="estx-step">
              <h2 tabIndex={-1} ref={headingRef} className="estx-h">What&apos;s your property address?</h2>
              <p className="estx-help">Start with the address so we know which roof we&apos;re looking at.</p>
              {field("address", "Property Address", { type: "text", autoComplete: "street-address", maxLength: 160, placeholder: "123 Main St" })}
              <div className="grid2">
                {field("city", "City", { type: "text", autoComplete: "address-level2", maxLength: 80, placeholder: "Dallas" })}
                {field("zip", "ZIP", { type: "text", autoComplete: "postal-code", inputMode: "numeric", maxLength: 10, placeholder: "30157" })}
              </div>
              {stepError && <p className="estx-err" role="alert">{stepError}</p>}
              <div className="estx-nav">
                <span />
                <button type="button" className="btn estx-next" onClick={nextFromAddress}>
                  Find my roof <span className="arr">→</span>
                </button>
              </div>
            </div>
          )}

          {qi >= 0 && qi < QUESTIONS.length && (() => {
            const q = QUESTIONS[qi];
            return (
              <fieldset className="estx-step" key={q.id}>
                <legend className="estx-legend">
                  <span tabIndex={-1} ref={headingRef} className="estx-h">{q.q}</span>
                </legend>
                {qi === 0 && roofPanel}
                {q.help && <p className="estx-help">{q.help}</p>}
                <div className={"estx-opts" + (q.opts.length > 4 && !q.tiers ? " two" : "") + (q.tiers ? " tiers" : "")}>
                  {q.opts.map((o) => {
                    const on = answers[q.id] === o.v;
                    return (
                      <label key={o.v} className={"estx-opt" + (on ? " on" : "") + (q.tiers ? " tier" : "")}>
                        <input
                          type="radio"
                          name={"estx-" + q.id}
                          value={o.v}
                          checked={on}
                          onChange={() => choose(q, o.v)}
                        />
                        {o.icon && <span className="estx-ico" aria-hidden="true">{o.icon}</span>}
                        {q.tiers ? (
                          <span className="estx-opt-t">
                            <span className="estx-tier-k">{o.t}</span>
                            <span className="estx-tier-n">{o.name}</span>
                            {o.feats.length > 0 && (
                              <span className="estx-tier-f">{o.feats.join(" · ")}</span>
                            )}
                          </span>
                        ) : (
                          <span className="estx-opt-t">{o.t}</span>
                        )}
                        <span className="estx-tick" aria-hidden="true">{on ? "✓" : ""}</span>
                      </label>
                    );
                  })}
                </div>

                {q.id === "issue" && isLeak && (
                  <div className="estx-leak" role="alert">
                    <strong>Water coming in right now?</strong>
                    <p>Calling is the fastest way to get help with an active leak.</p>
                    <a className="btn estx-call" href={"tel:" + brand.phone}>Call {brand.phone}</a>
                    <Link className="estx-leak-link" href="/emergency-roof-repair-dallas-ga/">
                      Emergency roof repair →
                    </Link>
                  </div>
                )}

                {stepError && <p className="estx-err" role="alert">{stepError}</p>}

                <div className="estx-nav">
                  <button type="button" className="estx-back" onClick={() => go(step - 1)}>← Back</button>
                  <button type="button" className="btn estx-next" onClick={() => nextFromQuestion(qi)}>
                    {q.id === "issue" && isLeak ? "Continue with the estimate" : "Next"} <span className="arr">→</span>
                  </button>
                </div>
              </fieldset>
            );
          })()}

          {step === CONTACT_STEP && (
            <div className="estx-step">
              <h2 tabIndex={-1} ref={headingRef} className="estx-h">How do we reach you?</h2>
              <p className="estx-help">
                For {[contact.address, contact.city, contact.zip].filter(Boolean).join(", ")}.{" "}
                <button type="button" className="estx-edit" onClick={() => go(ADDRESS_STEP)}>Change address</button>
              </p>
              {field("fullName", "Full Name", { type: "text", autoComplete: "name", maxLength: 80, placeholder: "Jane Homeowner" })}
              <div className="grid2">
                {field("phone", "Phone", { type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 20, placeholder: "(470) 000-0000" })}
                {field("email", "Email (optional)", { type: "email", autoComplete: "email", inputMode: "email", maxLength: 120, placeholder: "jane@email.com" })}
              </div>
              <div className="field">
                <label htmlFor="estx-notes">Anything else we should know? (optional)</label>
                <textarea
                  id="estx-notes"
                  rows={2}
                  maxLength={400}
                  value={contact.notes}
                  onChange={(ev) => setContact({ ...contact, notes: ev.target.value })}
                  placeholder="Tell us what you're seeing…"
                />
              </div>
              {stepError && <p className="estx-err" role="alert">{stepError}</p>}
              <div className="estx-nav">
                <button type="button" className="estx-back" onClick={() => go(step - 1)}>← Back</button>
                <button type="button" className="btn estx-next" onClick={nextFromContact}>
                  See my summary <span className="arr">→</span>
                </button>
              </div>
            </div>
          )}

          {step === RESULT_STEP && (
            <div className="estx-step estx-result">
              <h2 tabIndex={-1} ref={headingRef} className="estx-h">What your estimate will cover</h2>

              {roofPanel}

              {price && (
                <div className="estx-price">
                  <span>Estimated for your selected option</span>
                  <strong>{"$" + price.amount.toLocaleString("en-US")}</strong>
                </div>
              )}

              <div className="estx-path">
                <span className="estx-path-lbl">Likely starting point</span>
                <strong>{path.tag}</strong>
                <p>{path.body}</p>
              </div>

              {answers.tier && answers.tier !== "unsure" && (
                <p className="estx-note" style={{ marginTop: 0, marginBottom: "1rem" }}>
                  Roof option you picked: <strong>{labelOf("tier", answers.tier)}</strong>. We&apos;ll confirm the right fit after we see the roof.
                </p>
              )}

              <h3>What the inspection checks</h3>
              <ul className="estx-list">
                {checksFor(answers).map((c) => <li key={c}>{c}</li>)}
              </ul>

              <h3>What you get in writing</h3>
              <ul className="estx-list">
                <li>What we found, with photos from the inspection</li>
                <li>A written proposal: tear-off, decking assumptions, materials, and flashings</li>
                <li>A clear repair or replacement recommendation. You decide, with no same-day hard sell.</li>
              </ul>

              {(answers.insurance === "yes" || answers.insurance === "unknown") && (
                <p className="estx-note">
                  Insurance: we document what we see on the roof. Whether a claim is approved depends on your policy and your insurance company.
                </p>
              )}

              <h3>Your answers</h3>
              <dl className="estx-answers">
                <div>
                  <dt>Property</dt>
                  <dd>
                    {[contact.address, contact.city, contact.zip].filter(Boolean).join(", ")}{" "}
                    <button type="button" className="estx-edit" onClick={() => go(ADDRESS_STEP)} aria-label="Change: property address">Edit</button>
                  </dd>
                </div>
                {QUESTIONS.map((q, i) => (
                  <div key={q.id}>
                    <dt>{q.q.replace(/\?$/, "")}</dt>
                    <dd>
                      {labelOf(q.id, answers[q.id]) || "—"}{" "}
                      <button type="button" className="estx-edit" onClick={() => go(i + Q_OFFSET)} aria-label={"Change: " + q.q}>Edit</button>
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="estx-note">
                This summary is not a price. Every roof is different, so we price after the free inspection and put the number in writing.
              </p>

              {isLeak && (
                <div className="estx-leak small">
                  <strong>Still leaking?</strong> Call <a href={"tel:" + brand.phone}>{brand.phone}</a> or see{" "}
                  <Link href="/emergency-roof-repair-dallas-ga/">emergency roof repair</Link>.
                </div>
              )}

              <input
                type="text"
                name="_honeypot"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(ev) => setHoneypot(ev.target.value)}
                style={{ position: "absolute", opacity: 0, height: 0, width: 0, pointerEvents: "none" }}
                aria-hidden="true"
              />
              <TurnstileWidget ref={widgetRef} onToken={setTurnstileToken} resetSignal={resetSignal} />

              <div aria-live="polite">
                {status === "error" && <p className="form-status-error" role="alert">{msg}</p>}
                {(errors._form || localErrors._form) && status !== "error" && (
                  <p className="form-status-error" role="alert">{errors._form || localErrors._form}</p>
                )}
              </div>

              <div className="estx-nav">
                <button type="button" className="estx-back" onClick={() => go(CONTACT_STEP)}>← Back</button>
                <button className="btn estx-next" type="submit" disabled={status === "sending" || verifying}>
                  {verifying ? "Verifying…" : status === "sending" ? "Sending…" : "Send my estimate request"}
                </button>
              </div>
              <p className="form-note">
                By submitting you agree to be contacted by iRoofer Contractors about your roof.
              </p>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
