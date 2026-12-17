import type { Metadata } from "next";
import { Amp, CardShell, GoldRule } from "../invite/card-shell";
import { PROGRAMME } from "@/lib/programme";

export const metadata: Metadata = {
  title: "Reception Programme · Racheal & Christian",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function ProgrammePage() {
  return (
    <CardShell>
      <article className="programme-fade">
        <p className="text-sm tracking-[0.25em] text-gold uppercase">{PROGRAMME.label}</p>

        <p aria-hidden="true" className="mt-6 font-script text-4xl leading-none text-gold">
          R<Amp />C
        </p>

        <h1 className="mt-6 font-script text-[3.25rem] leading-[1.1] sm:text-[3.75rem]">
          Racheal <Amp /> Christian
        </h1>

        <p className="mt-5 text-xl font-medium">{PROGRAMME.date}</p>
        <p className="mt-1 text-muted">{PROGRAMME.venue}</p>

        <GoldRule className="my-8" />

        <h2 className="text-2xl font-medium">{PROGRAMME.heading}</h2>

        <ol className="mt-6 text-left">
          {PROGRAMME.items.map((item, i) => (
            <li
              key={item}
              className="flex items-baseline gap-4 border-b border-hairline py-3 last:border-b-0"
            >
              <span className="w-7 shrink-0 text-right font-medium text-gold tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-lg leading-snug">{item}</span>
            </li>
          ))}
        </ol>

        <GoldRule className="my-8" />

        <footer>
          <p className="text-xl font-medium">Thank You for Celebrating With Us!</p>
          <p className="mx-auto mt-3 max-w-[30ch] text-muted italic">
            Your love, presence and prayers mean the world to us.
          </p>
          <p className="mt-6 text-muted">With love,</p>
          <p className="mt-1 font-script text-4xl leading-tight">
            Racheal <Amp /> Christian
          </p>
        </footer>
      </article>
    </CardShell>
  );
}
