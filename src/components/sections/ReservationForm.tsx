import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import {
  initialReservation,
} from "../../types/reservation";

import type {
  Reservation,
  ReservationErrors,
} from "../../types/reservation";

import {
  getToday,
  generateTimeSlots,
  formatTime,
  isPastSlot,
  validateReservation,
} from "../../utils/reservation";

const timeSlots = generateTimeSlots();

const inputClass =
  "w-full border border-sand bg-ivory px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-sage";

const labelClass =
  "mb-2 block text-sm font-medium text-charcoal";

export default function ReservationForm() {
  const [form, setForm] = useState<Reservation>(
    initialReservation
  );

  const [errors, setErrors] =
    useState<ReservationErrors>({});

  const [submitted, setSubmitted] = useState(false);

  const reduceMotion = useReducedMotion();

  function updateField(
    field: keyof Reservation,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
      ...(field === "date" ? { time: "" } : {}),
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
      ...(field === "date" ? { time: undefined } : {}),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateReservation(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Demo only: no data is transmitted or stored.
    setSubmitted(true);
  }

  function resetForm() {
    setForm(initialReservation);
    setErrors({});
    setSubmitted(false);
  }

  function errorMessage(field: keyof Reservation) {
    return errors[field] ? (
      <p
        id={`${field}-error`}
        role="alert"
        className="mt-2 text-xs text-red-700"
      >
        {errors[field]}
      </p>
    ) : null;
  }

  function fieldAccessibility(field: keyof Reservation) {
    return {
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field]
        ? `${field}-error`
        : undefined,
    };
  }

  if (submitted) {
    return (
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-sand bg-white/40 p-8 text-center md:p-12"
        role="status"
      >
        <CheckCircle2
          size={52}
          strokeWidth={1.3}
          className="mx-auto mb-6 text-sage"
        />

        <h2 className="text-4xl">
          Thank you, {form.name.trim().split(/\s+/)[0]}!
        </h2>

        <p className="mt-5 leading-relaxed text-muted">
          You've successfully completed our demo
          reservation form.
        </p>

        <div className="mt-8 space-y-3 bg-sand/40 p-6 text-sm">
          <p>
            <strong>Date:</strong>{" "}
            {new Date(
              `${form.date}T00:00:00`
            ).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>

          <p>
            <strong>Time:</strong> {formatTime(form.time)}
          </p>

          <p>
            <strong>Guests:</strong> {form.guests}
          </p>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted">
          This is a demonstration. No actual table has
          been reserved, and no information has been sent.
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="mt-8 cursor-pointer border-b border-charcoal pb-2 text-sm font-medium"
        >
          Make another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <div className="border border-sand bg-white/40 p-6 md:p-10">

      <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-muted">
        A little something to look forward to
      </p>

      <h2 className="text-4xl md:text-5xl">
        Reserve your table.
      </h2>

      <p className="mt-5 text-sm leading-relaxed text-muted">
        Planning a catch-up, a quiet brunch or a special
        morning? Tell us when you'd like to visit.
      </p>

      <p className="mt-5 border-l-2 border-sage bg-sand/30 p-3 text-xs leading-relaxed text-muted">
        Demo form — no actual booking will be made.
        Please use sample contact information.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 space-y-6"
      >

        {/* Full name */}
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name *
          </label>

          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={100}
            value={form.name}
            onChange={(e) =>
              updateField("name", e.target.value)
            }
            className={inputClass}
            {...fieldAccessibility("name")}
          />

          {errorMessage("name")}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address *
          </label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
            value={form.email}
            onChange={(e) =>
              updateField("email", e.target.value)
            }
            className={inputClass}
            {...fieldAccessibility("email")}
          />

          {errorMessage("email")}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number *
          </label>

          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 XXXXX XXXXX"
            required
            maxLength={20}
            value={form.phone}
            onChange={(e) =>
              updateField("phone", e.target.value)
            }
            className={inputClass}
            {...fieldAccessibility("phone")}
          />

          {errorMessage("phone")}
        </div>

        {/* Date and time */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="date" className={labelClass}>
              Date *
            </label>

            <input
              id="date"
              type="date"
              min={getToday()}
              required
              value={form.date}
              onChange={(e) =>
                updateField("date", e.target.value)
              }
              className={inputClass}
              {...fieldAccessibility("date")}
            />

            {errorMessage("date")}
          </div>

          <div className="min-w-0">
            <label htmlFor="time" className={labelClass}>
              Time *
            </label>

            <select
              id="time"
              required
              disabled={!form.date}
              value={form.time}
              onChange={(e) =>
                updateField("time", e.target.value)
              }
              className={`${inputClass} disabled:opacity-50`}
              {...fieldAccessibility("time")}
            >
              <option value="">Select time</option>

              {timeSlots.map((time) => (
                <option
                  key={time}
                  value={time}
                  disabled={isPastSlot(form.date, time)}
                >
                  {formatTime(time)}
                </option>
              ))}
            </select>

            {errorMessage("time")}
          </div>
        </div>

        {/* Guests */}
        <div>
          <label htmlFor="guests" className={labelClass}>
            Number of guests *
          </label>

          <select
            id="guests"
            required
            value={form.guests}
            onChange={(e) =>
              updateField("guests", e.target.value)
            }
            className={inputClass}
            {...fieldAccessibility("guests")}
          >
            {Array.from({ length: 8 }, (_, index) => {
              const count = index + 1;

              return (
                <option key={count} value={count}>
                  {count} {count === 1 ? "guest" : "guests"}
                </option>
              );
            })}
          </select>

          {errorMessage("guests")}
        </div>

        {/* Special requests */}
        <div>
          <label htmlFor="requests" className={labelClass}>
            Special requests (optional)
          </label>

          <textarea
            id="requests"
            rows={4}
            maxLength={500}
            placeholder="Any dietary preferences, occasions or seating requests?"
            value={form.requests}
            onChange={(e) =>
              updateField("requests", e.target.value)
            }
            className={`${inputClass} resize-y`}
            {...fieldAccessibility("requests")}
          />

          <p className="mt-1 text-right text-xs text-muted">
            {form.requests.length}/500
          </p>

          {errorMessage("requests")}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-3 bg-sage px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-charcoal"
        >
          Request a reservation
          <ArrowRight size={18} />
        </button>

        <p className="text-center text-xs leading-relaxed text-muted">
          All reservation times are in IST.
          This form is for demonstration purposes only.
        </p>
      </form>
    </div>
  );
}