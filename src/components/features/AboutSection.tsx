import { ArrowUpRight } from "lucide-react";
import type { Certification, Experience } from "@/types/api";

interface AboutSectionProps {
  summary?: string;
  experiences?: Experience[];
  certifications?: Certification[];
}

export function AboutSection({
  summary,
  experiences = [],
  certifications = [],
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-16 border-t border-neutral-200 px-6 py-16 font-mono dark:border-neutral-800"
    >
      <div className="mb-10">
        <p className="text-[11px] uppercase tracking-widest text-neutral-500">
          01 / About
        </p>
        <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight">
          Education &amp; Background
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="border border-neutral-200 p-6 dark:border-neutral-800">
            <h3 className="text-[11px] uppercase tracking-widest text-neutral-500">
              Summary
            </h3>
            <p className="mt-4 whitespace-pre-line text-sm leading-6 text-neutral-700 dark:text-neutral-300">
              {summary || "Portfolio information is being prepared."}
            </p>
          </div>

          <div className="border border-neutral-200 p-6 dark:border-neutral-800">
            <h3 className="text-[11px] uppercase tracking-widest text-neutral-500">
              Education &amp; Experience
            </h3>
            <div className="mt-4 space-y-4">
              {experiences.map((entry) => (
                <div
                  key={entry.id}
                  className="border-l-2 border-neutral-200 pl-4 dark:border-neutral-800"
                >
                  <p className="font-sans text-base font-semibold">
                    {entry.title}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {[entry.organization, entry.dates]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-neutral-200 p-6 dark:border-neutral-800 lg:col-span-5">
          <h3 className="text-[11px] uppercase tracking-widest text-neutral-500">
            Certifications
          </h3>
          <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
            {certifications.map((certification) => (
              <li
                key={certification.id}
                className="flex items-start justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="font-sans text-base font-semibold">
                    {certification.name}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {[certification.issuer, certification.issued]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>

                {certification.credentialUrl ? (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 border border-neutral-300 px-2 py-1 text-[10px] text-neutral-700 hover:border-neutral-500 hover:text-neutral-900 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-500"
                  >
                    View Credentials
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Add a credential URL from the admin dashboard"
                    className="inline-flex shrink-0 cursor-not-allowed items-center border border-neutral-200 px-2 py-1 text-[10px] text-neutral-400 dark:border-neutral-800"
                  >
                    View Credentials
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
