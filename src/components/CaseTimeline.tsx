import { SiteConfig } from "@/config/siteConfig";

interface CaseTimelineProps {
  config: SiteConfig;
}

export default function CaseTimeline({ config }: CaseTimelineProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-800 sm:text-lg">
        <svg className="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Case Timeline
      </h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-3 top-2 h-[calc(100%-16px)] w-0.5 bg-slate-200 sm:left-4"></div>

        <div className="space-y-4">
          {config.timeline.map((event, index) => (
            <div key={index} className="relative flex gap-3 sm:gap-4">
              {/* Timeline dot */}
              <div
                className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full sm:h-8 sm:w-8 ${
                  event.status === "current"
                    ? "bg-emerald-500 ring-4 ring-emerald-100"
                    : "bg-red-500"
                }`}
              >
                {event.status === "current" ? (
                  <svg className="h-3 w-3 text-white sm:h-4 sm:w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <div className="h-1.5 w-1.5 rounded-full bg-white sm:h-2 sm:w-2"></div>
                )}
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1 pb-4">
                <p className="text-xs font-semibold text-red-600 sm:text-sm">{event.date}</p>
                <p className="mt-0.5 text-sm font-medium text-slate-800 sm:text-base">{event.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
