import { ArrowUpRight, Check, Copy, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import { FEATURED_PROJECTS, PROFILE, type ProjectItem } from '../utils/profileData';

interface TopBentoRowProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenReadmePreview: () => void;
}

export function TopBentoRow({
  onSelectProject,
  onOpenReadmePreview,
}: TopBentoRowProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [imgError, setImgError] = useState(false);
  const featuredBuild = FEATURED_PROJECTS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <section
      id="dashboard"
      aria-label="Profile dashboard"
      className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch"
    >
      {/* Primary Signature Orange Bento Hero Card (modeled on silencioorgs.dev) */}
      <article className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#EA580C] p-6 md:p-8 text-zinc-950 border border-orange-700/20">
        <div>
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs font-semibold tracking-wide text-orange-950/90">
              AI-Assisted Full-Stack Developer · {PROFILE.location}
            </p>
            <a
              href={PROFILE.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open silencioorgs.dev portfolio"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-950/20 bg-zinc-950/10 text-zinc-950 transition-colors duration-150 hover:bg-zinc-950 hover:text-orange-100"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.06]">
            {PROFILE.name}
          </h1>

          <p className="mt-3 text-sm md:text-base font-medium text-zinc-900/90 max-w-xl">
            {PROFILE.degree} · {PROFILE.institution}
          </p>

          <div className="mt-5 rounded-2xl bg-zinc-950 px-4 py-3 text-xs md:text-sm font-medium text-orange-200">
            {PROFILE.status}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <a
            href={PROFILE.links.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-orange-50 px-4 py-2 text-xs font-bold text-zinc-950 transition-colors duration-150 hover:bg-white whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
            <span>{PROFILE.links.portfolioLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-zinc-950/15 px-4 py-2 text-xs font-bold text-zinc-950 transition-colors duration-150 hover:bg-zinc-950/25 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenReadmePreview}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-zinc-950/25 px-4 py-2 text-xs font-bold text-zinc-950 transition-colors duration-150 hover:bg-zinc-950/10 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Preview .md Cards</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </article>

      {/* Currently Building Bento Card (AS-05 Exeku — matching silencioorgs.dev) */}
      <article className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold text-orange-600">
              {featuredBuild.code} · Currently building
            </span>
            <span className="font-mono font-semibold text-zinc-500">Live</span>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100 aspect-[16/10]">
            {!imgError ? (
              <img
                src={featuredBuild.imageUrl}
                alt={featuredBuild.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-50 to-stone-100 p-4 text-center">
                <span className="font-display text-lg font-bold text-zinc-800">
                  {featuredBuild.name}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900">
              {featuredBuild.name}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-600">
              {featuredBuild.tagline}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectProject(featuredBuild)}
            aria-label={`Inspect ${featuredBuild.name} specification`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors duration-150 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </article>

      {/* Right Column Stacked Bento: Metrics + Socials */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        <article className="flex-1 rounded-3xl border border-orange-200 bg-[#FFF7ED] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold text-orange-700">
              Snapshot
            </span>
            <span className="font-mono text-orange-900/70">GMT+8</span>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-2.5">
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-orange-200/80 bg-white px-2.5 py-2.5 text-center"
              >
                <dd className="font-mono text-base font-bold tabular-nums text-zinc-900">
                  {stat.value}
                </dd>
                <dt className="mt-0.5 text-[11px] font-medium text-zinc-500">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </article>

        <article className="rounded-3xl border border-stone-200 bg-white p-5">
          <p className="font-mono text-xs font-semibold text-zinc-500">
            Socials
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-zinc-800 transition-colors duration-150 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-zinc-800 transition-colors duration-150 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio website"
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-zinc-800 transition-colors duration-150 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.links.email}`}
              aria-label="Send email"
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-zinc-800 transition-colors duration-150 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
