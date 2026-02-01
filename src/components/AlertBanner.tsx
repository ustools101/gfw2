import { SiteConfig } from "@/config/siteConfig";

interface AlertBannerProps {
  config: SiteConfig;
}

export default function AlertBanner({ config }: AlertBannerProps) {
  return (
    <div className="border-b-4 border-amber-400 bg-amber-50 px-4 py-3 sm:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500">
            <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <span className="text-sm font-bold text-red-700 sm:text-base">{config.case.notificationType}</span>
        </div>
        <div className="text-xs text-slate-600 sm:ml-auto sm:text-sm">
          <span className="font-medium">Case Reference:</span>{" "}
          <span className="font-mono text-red-600">{config.case.reference}</span>
          <span className="mx-2">|</span>
          <span className="font-medium">Type:</span>{" "}
          <span className="text-red-600">{config.case.type}</span>
          <span className="mx-2">|</span>
          <span className="font-medium">Date:</span> {config.case.date}
        </div>
      </div>
    </div>
  );
}
