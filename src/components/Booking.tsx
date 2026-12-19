"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { jewellery, services, studio } from "@/lib/content";

type FormState = {
  name: string;
  phone: string;
  service: string;
  date: string;
  note: string;
};

const empty: FormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  note: "",
};

function prettyDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function isMonday(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).getDay() === 1;
}

function indianMobileDigits(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed || !/^\+?[\d\s()-]+$/.test(trimmed)) return null;
  let digits = trimmed.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return null;
  return digits;
}

function formatIndianMobile(digits: string) {
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

function mailHref(data: FormState) {
  const body = [
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Service: ${data.service}`,
    `Date: ${prettyDate(data.date)}`,
    data.note ? `Note: ${data.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return `mailto:${studio.email}?subject=${encodeURIComponent(`Booking: ${data.service}`)}&body=${encodeURIComponent(body)}`;
}

function whatsAppHref(data: FormState) {
  if (!studio.whatsapp) return "";
  const text = `Hello ${studio.name}, I would like to book ${data.service} on ${prettyDate(data.date)}. My name is ${data.name}. Phone: ${data.phone}.${data.note ? ` Note: ${data.note}` : ""}`;
  return `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function Booking() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<FormState | null>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = dateRef.current;
    if (!input) return;
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    input.min = local.toISOString().slice(0, 10);
  }, []);

  function update(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Add the name for the booking.";
    const mobile = indianMobileDigits(form.phone);
    if (!mobile) next.phone = "Enter a valid Indian mobile number.";
    if (!form.service) next.service = "Choose a service.";
    if (!form.date) next.date = "Choose a day.";
    else if (isMonday(form.date)) next.date = "Bookings are closed on Mondays.";
    setErrors(next);
    if (Object.keys(next).length > 0 || !mobile) return;
    setSent({
      ...form,
      name: form.name.trim(),
      phone: formatIndianMobile(mobile),
      note: form.note.trim(),
    });
  }

  if (sent) {
    const whatsapp = whatsAppHref(sent);
    return (
      <div className="confirm" role="status">
        <p className="kicker">Request ready</p>
        <h3>{sent.name}, the note for {sent.service} is ready.</h3>
        <p className="lede">
          {prettyDate(sent.date)} · {sent.phone}. This page does not store the request. Email or call the
          studio to hold the sitting.
        </p>
        <div className="confirm-actions">
          <a className="btn" href={mailHref(sent)}>
            Email this request
          </a>
          {whatsapp ? (
            <a className="btn ghost" href={whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          ) : null}
          <a className="btn ghost" href={`tel:${studio.phoneTel}`}>
            Call {studio.phoneDisplay}
          </a>
        </div>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setSent(null);
            setForm(empty);
          }}
        >
          Change the request
        </button>
      </div>
    );
  }

  return (
    <form className="book-form" noValidate onSubmit={onSubmit}>
      <div className="form-grid">
        <label>
          Name
          <input
            id="book-name"
            name="name"
            autoComplete="name"
            value={form.name}
            aria-invalid={Boolean(errors.name)}
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name ? <span className="field-error">{errors.name}</span> : null}
        </label>
        <label>
          Phone
          <input
            id="book-phone"
            name="phone"
            type="tel"
            autoComplete="tel-national"
            inputMode="tel"
            maxLength={16}
            placeholder="98765 43210 or +91 98765 43210"
            value={form.phone}
            aria-invalid={Boolean(errors.phone)}
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
        </label>
        <label>
          Service
          <select
            id="book-service"
            name="service"
            value={form.service}
            aria-invalid={Boolean(errors.service)}
            onChange={(event) => update("service", event.target.value)}
          >
            <option value="">Choose a service</option>
            <optgroup label="Beauty">
              {services.map((service) => (
                <option key={service.name} value={service.name}>
                  {service.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Imitation jewellery">
              {jewellery.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          </select>
          {errors.service ? <span className="field-error">{errors.service}</span> : null}
        </label>
        <label>
          Day
          <input
            ref={dateRef}
            id="book-date"
            name="date"
            type="date"
            value={form.date}
            aria-invalid={Boolean(errors.date)}
            onChange={(event) => update("date", event.target.value)}
          />
          {errors.date ? <span className="field-error">{errors.date}</span> : null}
        </label>
        <label className="span-2">
          Note
          <textarea
            id="book-note"
            name="note"
            rows={3}
            maxLength={400}
            placeholder="A wedding date, a function, or an imitation jewellery request…"
            value={form.note}
            onChange={(event) => update("note", event.target.value)}
          />
        </label>
      </div>
      <button className="btn submit" type="submit">
        Request a sitting
      </button>
    </form>
  );
}
