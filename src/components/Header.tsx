import { SiteConfig } from "@/config/siteConfig";

interface HeaderProps {
  config: SiteConfig;
}

export default function Header({ config }: HeaderProps) {
  return (
    <header className="relative bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 px-4 py-6 sm:px-6 lg:px-8">
      {/* Status Badge */}
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <div className="rotate-[-8deg] transform rounded-md border-2 border-emerald-500 bg-emerald-50 px-3 py-1.5 sm:px-4 sm:py-2">
          <span className="text-xs font-bold tracking-wide text-emerald-700 sm:text-sm">
            {config.case.status}
          </span>
        </div>
      </div>

      <div className="flex items-start gap-3 sm:gap-4">
        {/* Logo */}
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/10 sm:h-12 sm:w-12">
          <svg
            className="h-6 w-6 text-white sm:h-7 sm:w-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>

        <div className="min-w-0 flex-1 pr-20 sm:pr-28">
          <h1 className="text-lg font-bold text-white sm:text-xl lg:text-2xl">
            {config.organization.name}
          </h1>
          <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">
            {config.organization.tagline}
          </p>
          <a
            href={config.organization.websiteUrl}
            className="mt-1 inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 sm:text-sm"
          >
            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            {config.organization.website}
          </a>
        </div>
      </div>
    </header>
  );
}
