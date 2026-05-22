"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const packages = ["Resume Review", "Mock Interview", "Full Prep Package"];

type Status = "idle" | "submitting" | "success" | "error";

export default function IntakePage() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error || "Something went wrong.");
      }

      form.reset();
      setStatus("success");
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7] text-ink">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.18em] text-moss">
          Operations Coaching
        </Link>
        <Link href="/" className="text-sm font-medium text-ink/70 hover:text-ink">
          Back to home
        </Link>
      </header>

      <section className="mx-auto max-w-4xl px-5 pb-16 pt-8 sm:px-8 sm:pb-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Client intake
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
            Tell me what you are preparing for.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/75">
            This helps me understand your background before the session so we can spend less
            time guessing and more time organizing your examples, clarifying your impact,
            and preparing with structure.
          </p>
          <p className="mt-5 rounded-md border border-copper/20 bg-white px-4 py-3 text-sm leading-6 text-ink/70">
            Booking link coming soon. For now, submit the intake form and I&apos;ll follow up
            directly.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-lg border border-ink/10 bg-white p-5 shadow-soft sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="fullName" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone (optional)" name="phone" type="tel" />
            <Field label="Current role" name="currentRole" required />
            <Field label="Target role" name="targetRole" required />
            <Field label="Target company (optional)" name="targetCompany" />
            <Field label="Interview date (optional)" name="interviewDate" type="date" />

            <label className="grid gap-2 text-sm font-medium text-ink">
              Service package selected
              <select
                name="servicePackage"
                required
                className="h-12 rounded-md border border-ink/15 bg-[#fbfaf7] px-3 text-base outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20"
                defaultValue=""
              >
                <option value="" disabled>
                  Select a package
                </option>
                {packages.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-5 grid gap-2 text-sm font-medium text-ink">
            Biggest challenge
            <textarea
              name="biggestChallenge"
              required
              rows={5}
              className="rounded-md border border-ink/15 bg-[#fbfaf7] px-3 py-3 text-base outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20"
              placeholder="Example: I have strong operations examples, but I need help turning them into clear leadership stories."
            />
          </label>

          <div className="mt-5">
            <Field label="Resume link (optional)" name="resumeLink" type="url" />
          </div>

          <label className="mt-6 flex gap-3 rounded-md border border-ink/10 bg-field p-4 text-sm leading-6 text-ink/75">
            <input
              type="checkbox"
              name="consent"
              value="accepted"
              required
              className="mt-1 h-4 w-4 rounded border-ink/20 text-moss focus:ring-moss"
            />
            <span>
              I understand this is independent coaching and that no confidential or
              proprietary employer information will be provided.
            </span>
          </label>

          {status === "success" && (
            <div
              role="status"
              className="mt-6 rounded-md border border-moss/20 bg-moss/10 p-4 text-sm font-medium text-moss"
            >
              Thank you. Your intake was submitted successfully. I&apos;ll review it and
              follow up directly.
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="mt-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-7 w-full rounded-md bg-ink px-6 py-3 font-semibold text-white transition hover:bg-moss disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {status === "submitting" ? "Submitting..." : "Submit Intake"}
          </button>
        </form>
      </section>
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="h-12 rounded-md border border-ink/15 bg-[#fbfaf7] px-3 text-base outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20"
      />
    </label>
  );
}
