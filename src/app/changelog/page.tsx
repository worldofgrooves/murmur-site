import type { Metadata } from "next";
import Link from "next/link";
import { BUG_REPORT_URL } from "../release";
import { RELEASES, formatReleaseDate } from "./releases";

export const metadata: Metadata = {
  title: "Changelog — Murmur",
  description:
    "Every public Murmur release and what changed in it, newest first.",
  alternates: {
    canonical: "/changelog",
  },
  openGraph: {
    title: "Murmur Changelog",
    description: "Every public Murmur release and what changed in it.",
    url: "/changelog",
    type: "website",
    siteName: "Murmur",
  },
};

export default function ChangelogPage() {
  return (
    <main className="flex flex-col items-center overflow-x-hidden">
      <div className="w-full max-w-3xl mx-auto px-6 pt-16 pb-24">
        <Link
          href="/"
          className="text-sm text-[#555] hover:text-[#999] transition-colors"
        >
          ← Murmur
        </Link>

        <header className="mt-12 mb-16">
          <p className="text-xs font-medium uppercase tracking-widest text-[#555] mb-4">
            Changelog
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4 text-balance">
            What&apos;s new in Murmur
          </h1>
          <p className="text-lg text-[#888] leading-relaxed">
            Every public release, newest first. Murmur updates itself — or{" "}
            <Link
              href="/"
              className="text-[#C8845A] hover:text-[#d9956b] transition-colors"
            >
              download the latest version
            </Link>
            .
          </p>
        </header>

        <ol className="border-t border-white/[0.06]">
          {RELEASES.map((release) => (
            <li
              key={release.anchor}
              id={release.anchor}
              className="scroll-mt-24 grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-3 sm:gap-8 py-10 border-b border-white/[0.06]"
            >
              <div className="flex sm:flex-col gap-3 sm:gap-1 items-baseline">
                <time
                  dateTime={release.date}
                  className="text-sm text-[#ccc] tabular-nums"
                >
                  {formatReleaseDate(release.date)}
                </time>
                <span className="text-xs font-mono text-[#C8845A] whitespace-nowrap">
                  {release.version}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white mb-2 text-balance">
                  <a
                    href={`#${release.anchor}`}
                    className="hover:text-[#d9956b] transition-colors"
                  >
                    {release.title}
                  </a>
                </h2>
                <p className="text-[#888] leading-relaxed mb-5">
                  {release.summary}
                </p>
                <ul className="space-y-3">
                  {release.changes.map((change) => (
                    <li
                      key={change}
                      className="flex gap-3 text-sm text-[#999] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-[#C8845A]"
                      />
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-12 text-sm text-[#555]">
          Found something off?{" "}
          <a
            href={BUG_REPORT_URL}
            className="text-[#888] hover:text-white transition-colors"
          >
            Report a bug
          </a>
          .
        </p>
      </div>
    </main>
  );
}
