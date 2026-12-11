import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Smartphone,
  Palette,
  Bot,
  ShoppingCart,
  Cloud,
  Megaphone,
  Laptop,
  Menu,
  X,
  Sparkles,
  CheckCircle2,
  Send,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  Globe2,
  Layers3,
  ShieldCheck,
  Zap,
  ChevronDown,
} from "lucide-react";
import React, { useState } from "react";
import { services, budgetOptions } from "../data/content";

export default function GetQuote() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    details: "",
  });
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");
  const [waUrl, setWaUrl] = useState("");
  const [emailUrl, setEmailUrl] = useState("");
  const update = (key, value) => setForm((v) => ({ ...v, [key]: value }));
  async function submit(e) {
    e.preventDefault();
    setState("preparing");
    setMessage("");
    setWaUrl("");
    const whatsappNumber = String(import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const requestMessage = [
      "New Code Vibes project request",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Budget: ${form.budget}`,
      `Project details: ${form.details}`,
    ].join("\n");

    try {
      const response = await fetch("/api/project-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Email could not be sent. Please try again.");

      if (whatsappNumber.length >= 10) {
        setWaUrl(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(requestMessage)}`);
        setMessage("Your project request has been emailed successfully. Open WhatsApp below and press Send to share it there too.");
      } else {
        setMessage("Your project request has been emailed successfully. WhatsApp contact is not configured yet.");
      }
      setState("success");
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
      setState("error");
    }
  }

  return (
    <section className="request-section section-wrap" id="request">
      <div className="request-panel">
        <div className="request-intro">
          <span className="section-kicker">LET'S BUILD SOMETHING</span>
          <h2>
            Have an idea?
            <br />
            <em>Let's make it real.</em>
          </h2>
          <p>
            Tell us what you're imagining. Share a few details and the Code
            Vibes team will get back to you to discuss the next steps.
          </p>
          <div className="request-promise">
            <span>
              <ShieldCheck />
            </span>
            <div>
              <b>Your idea is in good hands.</b>
              <small>
                We treat every enquiry with care and confidentiality.
              </small>
            </div>
          </div>
          <div className="request-decoration">
            <Code2 size={115} />
            <span>
              BUILD
              <br />
              WHAT'S
              <br />
              NEXT.
            </span>
          </div>
        </div>
        <form className="request-form" onSubmit={submit}>
          <div className="form-heading">
            <span>PROJECT ENQUIRY</span>
            <small>Fields marked * are required</small>
          </div>
          <div className="form-grid">
            <label>
              Full Name *
              <input
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Enter your name"
                required
                minLength={2}
              />
            </label>
            <label>
              Email Address *
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Phone Number *
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+91 98765 43210"
                required
                minLength={8}
              />
            </label>
            <label>
              Required Service *
              <span className="select-wrap">
                <select
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  required
                >
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Other / Not sure yet</option>
                </select>
                <ChevronDown size={16} />
              </span>
            </label>
            <label className="full-field">
              Project Budget *
              <span className="select-wrap">
                <select
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  required
                >
                  <option value="">Choose your estimated budget</option>
                  {budgetOptions.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </span>
            </label>
            <label className="full-field">
              Project Details *
              <textarea
                value={form.details}
                onChange={(e) => update("details", e.target.value)}
                placeholder="Tell us about your idea, goals, features or timeline..."
                rows="4"
                required
                minLength={10}
              />
            </label>
          </div>
          {message && (
            <div
              className={
                state === "error"
                  ? "form-alert error-alert"
                  : "form-alert success-alert"
              }
            >
              {state === "success" && <CheckCircle2 size={18} />}
              <span>
                {message}
                
              </span>
            </div>
          )}
          {state === "success" && waUrl && (
            <div className="message-actions">
              <a className="whatsapp-followup" href={waUrl} target="_blank" rel="noreferrer">
                Open WhatsApp and Send <ArrowUpRight size={16} />
              </a>
            </div>
          )}
          <button
            className="btn-primary submit-btn"
            disabled={state === "preparing"}
          >
            {state === "preparing"
              ? "Sending email..."
              : "Submit Project Request"}
            <Send size={17} />
          </button>
          <small className="form-privacy">
            By submitting, you agree that we may contact you about this project.
          </small>
        </form>
      </div>
    </section>
  );
}
