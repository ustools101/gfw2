import { SiteConfig } from "@/config/siteConfig";

interface RequiredActionsProps {
  config: SiteConfig;
}

export default function RequiredActions({ config }: RequiredActionsProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-800 sm:text-lg">
        <svg className="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        Required Actions
      </h2>

      <div className="space-y-4">
        {/* For Institution */}
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 sm:p-4">
          <h3 className="mb-2 text-sm font-semibold text-amber-800">
            For {config.recipient.financialInstitution}:
          </h3>
          <ul className="space-y-2">
            {config.requiredActions.forInstitution.map((action, index) => (
              <li key={index} className="flex items-start gap-2 text-xs text-amber-700 sm:text-sm">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                {action}
              </li>
            ))}
          </ul>
        </div>

        {/* For Recipient */}
        <div className="rounded-lg border border-sky-200 bg-sky-50 p-3 sm:p-4">
          <h3 className="mb-2 text-sm font-semibold text-sky-800">
            For Mr. {config.recipient.name}:
          </h3>
          <ul className="space-y-2">
            {config.requiredActions.forRecipient.map((action, index) => (
              <li key={index} className="flex items-start gap-2 text-xs text-sky-700 sm:text-sm">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {action}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
