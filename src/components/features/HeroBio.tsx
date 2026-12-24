import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/features/Avatar";
import { resolveAssetUrl } from "@/lib/apiClient";

interface HeroBioProps {
  headline: string;
  name: string;
  bioLine1: string;
  bioLine2: string;
  roleText: string;
  ctaLabel: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  avatarUrl?: string;
  avatarLoading?: boolean;
  onCtaClick: () => void;
}

export function HeroBio({
  headline,
  name,
  bioLine1,
  bioLine2,
  roleText,
  ctaLabel,
  githubUrl,
  linkedinUrl,
  resumeUrl,
  avatarUrl,
  avatarLoading = false,
  onCtaClick,
}: HeroBioProps) {
  return (
    <div className="space-y-5 text-center font-mono sm:text-left">
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-4">
        <Avatar
          src={avatarUrl ? resolveAssetUrl(avatarUrl) : undefined}
          alt={name}
          isLoading={avatarLoading}
        />
        <h1 className="max-w-xl font-sans text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-left sm:text-5xl">
          {headline}
        </h1>
      </div>

      <p className="text-base text-neutral-900 dark:text-neutral-100 sm:text-lg">
        I&apos;m{" "}
        <span className="font-semibold text-blue-600 dark:text-blue-400">
          {name}
        </span>
        , {roleText}
      </p>

      <div className="mx-auto max-w-lg space-y-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:mx-0">
        <p>{bioLine1}</p>
        <p>{bioLine2}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2 sm:justify-start">
        <Button
          onClick={onCtaClick}
          className="rounded-none bg-neutral-900 px-5 py-5 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          {ctaLabel} <ArrowRight className="ml-2 h-3.5 w-3.5" />
        </Button>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 items-center gap-1.5 border border-neutral-200 bg-white px-3 text-xs text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-neutral-100"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 items-center gap-1.5 border border-neutral-200 bg-white px-3 text-xs text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-neutral-100"
          >
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={resolveAssetUrl(resumeUrl)}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 items-center gap-1.5 border border-neutral-200 bg-white px-3 text-xs text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-neutral-100"
          >
            <FileText className="h-3.5 w-3.5" /> CV
          </a>
        </div>
      </div>
    </div>
  );
}
