import { SiteConfig } from "@/config/siteConfig";

interface TransactionDetailsProps {
  config: SiteConfig;
}

export default function TransactionDetails({ config }: TransactionDetailsProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-800 sm:text-lg">
        <svg className="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Transaction Details
      </h2>

      {/* Amount Highlight */}
      <div className="mb-4 rounded-lg border-2 border-emerald-200 bg-emerald-50 p-4 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">Total Loss / Secured Amount</p>
        <p className="mt-1 text-2xl font-bold text-emerald-700 sm:text-3xl">${config.transaction.amount}</p>
      </div>

      {/* Additional Loss Details */}
      <div className="mb-4 space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-amber-600">•</span>
          <p className="text-sm text-amber-800">{config.transaction.additionalLosses}</p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 text-amber-600">•</span>
          <p className="text-sm text-amber-800">{config.transaction.inheritanceNote}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Originating Entity</p>
          <p className="mt-1 text-sm font-medium text-slate-700">{config.transaction.originatingEntity}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Intended Transfer Date</p>
          <p className="mt-1 text-sm text-slate-700">{config.transaction.intendedTransferDate}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Interception Date</p>
          <p className="mt-1 text-sm text-slate-700">{config.transaction.interceptionDate}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Current Status</p>
          <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-sm font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            {config.transaction.currentStatus}
          </p>
        </div>
      </div>
    </section>
  );
}
