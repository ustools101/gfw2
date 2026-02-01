import { SiteConfig } from "@/config/siteConfig";

interface RecipientDetailsProps {
  config: SiteConfig;
}

export default function RecipientDetails({ config }: RecipientDetailsProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-800 sm:text-lg">
        <svg className="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        Intended Recipient Details
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Beneficiary Name</p>
          <p className="mt-1 text-sm font-semibold text-slate-900 sm:text-base">{config.recipient.name}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Address</p>
          <p className="mt-1 text-sm text-slate-700">
            {config.recipient.address.line1}
            <br />
            {config.recipient.address.line2}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Intended Financial Institution</p>
          <p className="mt-1 text-sm text-slate-700">{config.recipient.financialInstitution}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Transaction Reference</p>
          <p className="mt-1 font-mono text-sm text-slate-700">{config.recipient.transactionReference}</p>
        </div>
      </div>
    </section>
  );
}
