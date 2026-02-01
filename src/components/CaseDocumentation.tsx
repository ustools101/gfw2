import { SiteConfig } from "@/config/siteConfig";

interface CaseDocumentationProps {
  config: SiteConfig;
}

export default function CaseDocumentation({ config }: CaseDocumentationProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-800 sm:text-lg">
        <svg className="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Case Documentation
      </h2>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-500">Investigation Report</p>
          <p className="mt-1 font-mono text-xs font-medium text-slate-800 sm:text-sm">{config.documentation.investigationReport}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-500">Forensic Analysis</p>
          <p className="mt-1 font-mono text-xs font-medium text-slate-800 sm:text-sm">{config.documentation.forensicAnalysis}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-500">Law Enforcement Ref</p>
          <p className="mt-1 font-mono text-xs font-medium text-slate-800 sm:text-sm">{config.documentation.lawEnforcementRef}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-500">Asset Hold Reference</p>
          <p className="mt-1 font-mono text-xs font-medium text-slate-800 sm:text-sm">{config.documentation.assetHoldReference}</p>
        </div>
      </div>
    </section>
  );
}
