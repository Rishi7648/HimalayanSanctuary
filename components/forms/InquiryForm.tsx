"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export type TripOption = { slug: string; title: string; priceUsd: number };

type InquiryFormValues = z.infer<typeof schema>;

type InquiryFormProps = {
  trips?: TripOption[];
  defaultTripSlug?: string;
  compact?: boolean;
};

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().max(30, "Phone number is too long").optional().or(z.literal("")),
  country: z.string().trim().min(2, "Please enter your country").max(60),
  tripSlug: z.string().optional(),
  preferredDate: z.string().optional(),
  travelers: z.coerce.number().int().min(1, "At least one traveller").max(50, "For groups over 50, please contact us"),
  message: z.string().trim().min(10, "Please tell us a little about your trip (10+ characters)").max(2000),
  website: z.string().max(0, "Spam detected").optional(), // honeypot — must stay empty
});

export default function InquiryForm({ trips = [], defaultTripSlug = "", compact = false }: InquiryFormProps) {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { tripSlug: defaultTripSlug, travelers: 2, website: "" },
  });

  async function onSubmit(values: InquiryFormValues) {
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("success");
      reset({ fullName: "", email: "", phone: "", country: "", tripSlug: values.tripSlug, preferredDate: "", travelers: 2, message: "", website: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-xl border border-forest-900/10 bg-white p-8 text-center shadow-card">
        <CheckCircle2 size={40} className="mb-4 text-forest-600" />
        <h3 className="font-display text-xl text-forest-950">Thank you — your inquiry is on its way</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-mountain-900/70">
          Our travel specialists usually reply within one working day. We have emailed a copy of your message to you.
        </p>
        <button type="button" className="btn-outline mt-6 text-xs" onClick={() => setStatus("idle")}>
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="field-label">
            Full name <span className="text-ember-600">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            className="field-input"
            placeholder="e.g. Anna Meyer"
            {...register("fullName")}
            aria-invalid={!!errors.fullName}
          />
          {errors.fullName && <p className="mt-1 text-xs text-ember-600">{errors.fullName.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="field-label">
            Email <span className="text-ember-600">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="field-input"
            placeholder="you@example.com"
            {...register("email")}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="mt-1 text-xs text-ember-600">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="field-label">
            Phone number <span className="text-xs font-normal text-mountain-900/50">(optional)</span>
          </label>
          <input id="phone" type="tel" autoComplete="tel" className="field-input" placeholder="+44 20 1234 5678" {...register("phone")} />
        </div>
        <div>
          <label htmlFor="country" className="field-label">
            Country <span className="text-ember-600">*</span>
          </label>
          <input id="country" type="text" autoComplete="country-name" className="field-input" placeholder="Where are you travelling from?" {...register("country")} />
          {errors.country && <p className="mt-1 text-xs text-ember-600">{errors.country.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="tripSlug" className="field-label">
            Trip of interest
          </label>
          <select id="tripSlug" className="field-input" {...register("tripSlug")}>
            <option value="">Not sure yet — advise me</option>
            {trips.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="preferredDate" className="field-label">
            Preferred travel date <span className="text-xs font-normal text-mountain-900/50">(optional)</span>
          </label>
          <input id="preferredDate" type="date" className="field-input" {...register("preferredDate")} />
        </div>
      </div>

      <div>
        <label htmlFor="travelers" className="field-label">
          Number of travellers <span className="text-ember-600">*</span>
        </label>
        <input id="travelers" type="number" min="1" max="50" className="field-input sm:max-w-[160px]" {...register("travelers")} />
        {errors.travelers && <p className="mt-1 text-xs text-ember-600">{errors.travelers.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="field-label">
          Message <span className="text-ember-600">*</span>
        </label>
        <textarea
          id="message"
          rows={compact ? 4 : 5}
          className="field-input"
          placeholder="Tell us about your group, fitness level, dates and what you would like to see."
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-xs text-ember-600">{errors.message.message}</p>}
      </div>

      {/* Honeypot — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2 rounded-md border border-ember-600/30 bg-ember-50 p-3 text-sm text-ember-700" role="alert">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          {errorMessage}
        </div>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send size={16} /> Send Inquiry
          </>
        )}
      </button>
      <p className="text-xs text-mountain-900/50">
        We store your details only to respond to this inquiry. We never share them with third parties.
      </p>
    </form>
  );
}
