import { SiteConfig } from "@/config/siteConfig";

interface FooterProps {
  config: SiteConfig;
}

export default function Footer({ config }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      {/* Disclaimer */}
      <div className="mb-4">
        <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
          {config.footer.disclaimer}
        </p>
      </div>

      {/* Important Notice */}
      <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 sm:p-4">
        <div className="flex items-start gap-2">
          <svg className="mt-0.5 h-4 w-4 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p className="text-xs font-semibold text-red-700 sm:text-sm">IMPORTANT DISCLAIMER:</p>
            <p className="mt-1 text-xs leading-relaxed text-red-600">
              {config.footer.importantNotice}
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-200 pt-4 text-center">
        <p className="text-xs text-slate-500">
          {config.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
