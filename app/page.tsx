import Link from "next/link";

const packages = [
  {
    name: "Resume Review",
    price: "$99",
    bestFor:
      "Best for candidates who have done the work but need a resume that explains scope, ownership, and measurable impact more clearly.",
    includes: [
      "Resume positioning tied to the role you want",
      "Cleaner bullets built around action, scale, and results",
      "Practical guidance on what to cut, clarify, or move up"
    ]
  },
  {
    name: "Mock Interview",
    price: "$149",
    bestFor:
      "Best for operations professionals who need to practice real examples until the answers sound structured, natural, and specific.",
    includes: [
      "One focused mock interview",
      "Feedback on clarity, structure, and delivery",
      "STAR story cleanup and next-step priorities"
    ]
  },
  {
    name: "Full Prep Package",
    price: "$399",
    bestFor:
      "Best for candidates who want to organize their resume, build stronger stories, and prepare with a clear plan.",
    includes: [
      "Resume review and positioning",
      "STAR story development from real work examples",
      "Two mock interviews with direct, practical feedback"
    ]
  }
];

const helpAreas = [
  "Resume positioning",
  "STAR story building",
  "Mock interview practice",
  "Leadership communication",
  "Promotion readiness",
  "Operations career strategy"
];

const audience = [
  "Warehouse and operations leaders preparing for interviews",
  "Early-career managers learning how to explain leadership impact clearly",
  "Frontline leaders pursuing promotion into larger scope roles",
  "Operators who need to turn messy work examples into strong leadership stories"
];

const steps = [
  "You submit the intake form with your target role, timeline, and biggest challenge.",
  "I review your background and look for examples with real ownership and measurable impact.",
  "We clean up your resume, story structure, or interview answers with direct feedback.",
  "You leave with clearer examples, stronger positioning, and focused next steps."
];

const boundaries = [
  "We do not provide confidential or proprietary employer information.",
  "We do not share internal interview questions, rubrics, documents, or hiring materials.",
  "We do not guarantee job offers or promotions.",
  "We do not represent or speak on behalf of any employer.",
  "Coaching is based on general leadership, resume, interview, and operations best practices."
];

const faqs = [
  {
    question: "Is this affiliated with any employer?",
    answer:
      "No. This is independent coaching and is not affiliated with, endorsed by, or sponsored by any employer or company."
  },
  {
    question: "Do you guarantee I will get the job?",
    answer:
      "No. Coaching can help you prepare, communicate more clearly, and practice with structure, but hiring and promotion decisions are made by employers."
  },
  {
    question: "Can you help if I am not in operations?",
    answer:
      "Often, yes. The coaching is strongest for operations, warehouse, logistics, and people-leadership roles, but the same structure can help many candidates prepare."
  },
  {
    question: "What happens after I submit the intake form?",
    answer:
      "I review your background, target role, and challenge, then follow up directly with next steps for scheduling and preparation."
  },
  {
    question: "Do I need a resume before booking?",
    answer:
      "No. A resume helps, but it is not required. If you do not have one yet, we can start with your experience, target role, and the stories you need to develop."
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbfaf7] text-ink">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.18em] text-moss">
          Operations Coaching
        </Link>
        <nav className="flex items-center gap-4 text-sm text-ink/75">
          <a className="hidden hover:text-ink sm:inline" href="#services">
            Packages
          </a>
          <a className="hidden hover:text-ink sm:inline" href="#faq">
            FAQ
          </a>
          <Link
            href="/intake"
            className="rounded-md bg-ink px-4 py-2 font-medium text-white transition hover:bg-moss"
          >
            Start intake
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-14 pt-8 sm:px-8 md:grid-cols-[1.08fr_0.92fr] md:items-center md:pb-20 md:pt-14">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Founder-led coaching for operations professionals
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            Turn your operations experience into interview stories that actually land.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">
            I help operations professionals, warehouse leaders, and early-career managers
            organize their experience, clean up their stories, and explain their impact
            clearly in leadership interviews.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/intake"
              className="rounded-md bg-ink px-6 py-3 text-center font-semibold text-white transition hover:bg-moss"
            >
              Start the intake form
            </Link>
            <a
              href="#services"
              className="rounded-md border border-ink/20 px-6 py-3 text-center font-semibold text-ink transition hover:border-moss hover:text-moss"
            >
              View coaching packages
            </a>
          </div>
          <p className="mt-5 rounded-md border border-copper/20 bg-white px-4 py-3 text-sm leading-6 text-ink/70">
            Booking link coming soon. For now, submit the intake form and I&apos;ll follow up
            directly.
          </p>
        </div>

        <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <div className="rounded-md bg-field p-5">
            <div className="border-b border-ink/10 pb-5">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-copper">
                Coaching focus
              </p>
              <p className="mt-3 text-2xl font-semibold leading-snug">
                Real examples. Measurable impact. Clear communication.
              </p>
            </div>
            <div className="mt-5 grid gap-3">
              {["What happened?", "What did you lead?", "What changed because of you?"].map(
                (item) => (
                  <div key={item} className="rounded-md bg-white px-4 py-3">
                    <p className="text-sm font-semibold text-ink">{item}</p>
                  </div>
                )
              )}
            </div>
            <div className="mt-5 rounded-md bg-ink p-4 text-white">
              <p className="text-sm leading-6 text-white/80">
                The work is not to invent a perfect answer. It is to organize what actually
                happened and explain why it mattered.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
              Founder-led
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Built for operators by someone who understands operations.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-ink/75">
              Most candidates do not struggle because they lack experience. They struggle
              because they do not know how to translate their work into clear leadership
              stories. This coaching is built around helping you organize your real
              experience, explain measurable impact, and prepare with structure.
            </p>
            <div className="mt-6 rounded-lg border border-copper/20 bg-[#fffaf3] p-5">
              <p className="text-sm font-semibold text-copper">Founder note</p>
              <p className="mt-2 leading-7 text-ink/75">
                My coaching style is direct, practical, and based on real leadership
                situations, not memorized scripts. The goal is to help you sound prepared,
                clear, and authentic.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-lg border border-ink/10 bg-ink p-7 text-white sm:p-9">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">
            Founder message
          </p>
          <p className="mt-5 max-w-4xl text-2xl font-semibold leading-snug sm:text-3xl">
            I built this because many strong operators have real impact, but they struggle
            to explain it clearly in interviews. My goal is to help you take the work you
            have already done, organize it, and communicate it in a way that sounds
            confident, structured, and real.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            How I help
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Practical support for the parts of preparation that need structure.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {helpAreas.map((area) => (
            <div key={area} className="rounded-lg border border-ink/10 bg-white p-5">
              <div className="mb-5 h-1.5 w-12 rounded-full bg-copper" />
              <h3 className="text-lg font-semibold">{area}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/70">
                Organize the details, pull out the impact, and make the answer easier to
                deliver.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-field py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
              Session feel
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              What a session feels like.
            </h2>
          </div>
          <p className="rounded-lg bg-white p-6 text-lg leading-8 text-ink/75">
            We will break down your real work examples, identify where you showed judgment,
            ownership, and measurable impact, clean up the story structure, and practice
            delivering it until it sounds natural.
          </p>
        </div>
      </section>

      <section id="services" className="border-y border-ink/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
              Coaching packages
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Choose the level of structure you need right now.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {packages.map((service) => (
              <article
                key={service.name}
                className="rounded-lg border border-ink/10 bg-[#fbfaf7] p-6"
              >
                <div className="border-b border-ink/10 pb-5">
                  <h3 className="text-xl font-semibold">{service.name}</h3>
                  <p className="mt-2 text-3xl font-semibold text-copper">{service.price}</p>
                </div>
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-moss">
                  Best for
                </p>
                <p className="mt-2 leading-7 text-ink/75">{service.bestFor}</p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-moss">
                  Included
                </p>
                <ul className="mt-3 space-y-3 text-sm text-ink/75">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-copper" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Who this is for
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            For operators moving into bigger leadership moments.
          </h2>
        </div>
        <ul className="grid gap-3">
          {audience.map((item) => (
            <li key={item} className="rounded-md border border-ink/10 bg-white p-4 text-ink/75">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="process" className="bg-field py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Process
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
            Simple, direct, and focused on the examples you need to explain well.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step} className="rounded-lg bg-white p-5">
                <p className="text-sm font-semibold text-copper">0{index + 1}</p>
                <p className="mt-4 leading-7 text-ink/75">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 rounded-lg border border-ink/10 bg-white p-6 sm:p-8 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
              What we do not do
            </p>
            <h2 className="mt-3 text-3xl font-semibold">Clear boundaries matter.</h2>
          </div>
          <ul className="grid gap-3">
            {boundaries.map((item) => (
              <li key={item} className="flex gap-3 leading-7 text-ink/75">
                <span className="mt-3 h-1.5 w-1.5 rounded-full bg-moss" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="border-y border-ink/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Common questions.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-lg bg-[#fbfaf7] p-5">
                <h3 className="text-lg font-semibold">{faq.question}</h3>
                <p className="mt-3 leading-7 text-ink/75">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-white py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm leading-7 text-ink/70">
            This coaching service is independent and not affiliated with, endorsed by, or
            sponsored by any employer or company. Coaching is based on general leadership,
            interview, resume, and operations management best practices. No confidential or
            proprietary employer information is shared.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-lg bg-ink p-8 text-white sm:p-10">
          <h2 className="text-3xl font-semibold sm:text-4xl">Ready to prepare?</h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/75">
            Start with the intake form. I&apos;ll review your background, look for the
            strongest examples, and follow up with the best next step for your situation.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">
            Booking link coming soon. For now, submit the intake form and I&apos;ll follow up
            directly.
          </p>
          <Link
            href="/intake"
            className="mt-7 inline-flex rounded-md bg-white px-6 py-3 font-semibold text-ink transition hover:bg-field"
          >
            Start the intake form
          </Link>
        </div>
      </section>
    </main>
  );
}
