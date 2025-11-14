"use client";

import { useMemo, useState } from "react";
import {
  catalysts,
  frameworks,
  milestones,
  pulses,
  type Catalyst,
} from "@/data/constellations";

const moodCopy: Record<Catalyst["mood"], string> = {
  playful: "Inject sparks of curiosity and experimentation.",
  focused: "Sharpen intent and align on the next decisive move.",
  bold: "Stretch ambition and narrate a future worth chasing.",
};

function buildNarrative(theme: string, catalyst: Catalyst) {
  const baseTheme = theme.trim();
  const headline = baseTheme
    ? `${baseTheme
        .split(" ")
        .map((word) =>
          word ? word.charAt(0).toUpperCase() + word.slice(1) : "",
        )
        .join(" ")} Flow`
    : `${catalyst.title} Flow`;

  const resonance = baseTheme
    ? `We anchor around “${baseTheme}” as the tension worth solving.`
    : "We start by naming the tension in front of the team.";

  return {
    headline,
    resonance,
    path: catalyst.narrative,
  };
}

export default function Home() {
  const [theme, setTheme] = useState("");
  const [mood, setMood] = useState<Catalyst["mood"]>("playful");
  const [selectedCatalyst, setSelectedCatalyst] = useState<Catalyst>(
    catalysts[0],
  );

  const narrative = useMemo(
    () => buildNarrative(theme, selectedCatalyst),
    [theme, selectedCatalyst],
  );

  const handleGenerate = () => {
    const pool = catalysts.filter((item) => item.mood === mood);
    const choice =
      pool[Math.floor(Math.random() * pool.length)] ?? catalysts[0];
    setSelectedCatalyst(choice);
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.28),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(79,70,229,0.18),_transparent_65%)]" />

      <section className="relative z-10 flex flex-col items-center gap-8 px-6 pt-24 pb-16 text-center sm:px-10 lg:px-20">
        <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.32em] text-cyan-200 backdrop-blur">
          Knowledge Kernel
        </span>
        <h1 className="max-w-4xl bg-gradient-to-br from-cyan-200 via-white to-violet-300 bg-clip-text text-4xl font-semibold leading-tight text-transparent sm:text-5xl lg:text-6xl">
          Orchestrate narrative-driven strategy with confident, playful
          rituals.
        </h1>
        <p className="max-w-3xl text-base text-slate-300 sm:text-lg">
          The Knowledge Kernel studio distills signals into tools your teams can
          activate today. Align on language, assemble immersive rituals, and
          move ideas from whisper to launch with a shared creative cadence.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:translate-y-0.5 hover:bg-cyan-300"
            onClick={handleGenerate}
          >
            Spin Today&apos;s Ritual
          </button>
          <a
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/40 hover:text-white"
            href="#idea-generator"
          >
            Explore Playbook
          </a>
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:px-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {frameworks.map((framework) => (
            <article
              key={framework.id}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-lg transition hover:border-cyan-300/60 hover:bg-cyan-300/10"
            >
              <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.35),_transparent_55%)]" />
              </div>
              <span className="relative inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-cyan-200">
                {framework.cadence}
              </span>
              <h2 className="relative mt-4 text-2xl font-semibold text-white">
                {framework.name}
              </h2>
              <p className="relative mt-3 text-sm text-slate-300">
                {framework.purpose}
              </p>
              <div className="relative mt-6 flex items-center gap-2 text-xs font-medium text-cyan-200">
                <span className="inline-flex h-2 w-2 rounded-full bg-cyan-200" />
                {framework.signal}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:px-20">
        <div className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent p-8 lg:flex-row">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white">
              Signal Pulseboard
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Track the momentum of emerging ideas and decide where to amplify
              attention. Use the radar to prioritize experiments for the next
              sprint.
            </p>
          </div>
          <div className="flex-1 space-y-6">
            {pulses.map((pulse) => (
              <div key={pulse.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">
                    {pulse.title}
                  </p>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-cyan-200">
                    {pulse.confidence}% signal fit
                  </span>
                </div>
                <p className="text-xs text-slate-300">{pulse.description}</p>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400"
                    style={{ width: `${pulse.confidence}%` }}
                  />
                </div>
                <p className="text-xs text-cyan-200">{pulse.velocity}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="idea-generator"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:px-20"
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
            <h3 className="text-xl font-semibold text-white">
              Ritual Playbook Generator
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Choose a mood, name the tension you&apos;re exploring, and spin a
              fresh ritual to guide your next workshop or planning session.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="theme-input"
                  className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200"
                >
                  Anchor Tension
                </label>
                <input
                  id="theme-input"
                  value={theme}
                  onChange={(event) => setTheme(event.target.value)}
                  placeholder="e.g. onboarding clarity, AI positioning, team rituals"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
                />
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                  Mood Lens
                </p>
                <div className="flex flex-wrap gap-3">
                  {(["playful", "focused", "bold"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMood(option)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        mood === option
                          ? "border-cyan-300 bg-cyan-300/20 text-white"
                          : "border-white/10 bg-white/5 text-slate-200 hover:border-white/30"
                      }`}
                    >
                      {option.toUpperCase()}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-300">
                  {moodCopy[mood]}
                </p>
              </div>

              <div>
                <button
                  onClick={handleGenerate}
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:translate-y-0.5 hover:shadow-cyan-500/30"
                >
                  Generate Ritual Blueprint
                </button>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.4),_transparent_55%)] opacity-60" />
            <div className="relative space-y-6">
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
                {selectedCatalyst.title}
              </span>
              <div>
                <h4 className="text-2xl font-semibold text-white">
                  {narrative.headline}
                </h4>
                <p className="mt-2 text-sm text-slate-200">
                  {narrative.resonance}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                  Ingredients
                </p>
                <ul className="space-y-2 text-sm text-slate-100">
                  {selectedCatalyst.ingredients.map((ingredient) => (
                    <li
                      key={ingredient}
                      className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                  Facilitation Cue
                </p>
                <p className="mt-2 text-sm text-slate-200">{narrative.path}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 sm:px-10 lg:px-20">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Roadmap Constellation
              </h3>
              <p className="text-sm text-slate-300">
                Chart how ideas move from discovery to narrative adoption across
                the year.
              </p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
              Orbit 2024
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {milestones.map((milestone) => (
              <article
                key={milestone.id}
                className="relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
                    {milestone.label}
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                    {milestone.quarter}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-white">
                  {milestone.headline}
                </h4>
                <p className="text-sm text-slate-300">{milestone.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 px-6 py-8 text-center text-xs text-slate-400 sm:px-10">
        © {new Date().getFullYear()} Knowledge Kernel Studio. Crafted for
        narrative strategists who prototype the future together.
      </footer>
    </main>
  );
}
