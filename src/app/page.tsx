import { siteConfig } from "@/config/siteConfig";
import Header from "@/components/Header";
import AlertBanner from "@/components/AlertBanner";
import RecipientDetails from "@/components/RecipientDetails";
import TransactionDetails from "@/components/TransactionDetails";
import CaseTimeline from "@/components/CaseTimeline";
import CaseOfficer from "@/components/CaseOfficer";
import RequiredActions from "@/components/RequiredActions";
import ContactInfo from "@/components/ContactInfo";
import CaseDocumentation from "@/components/CaseDocumentation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Main Card */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          {/* Header */}
          <Header config={siteConfig} />
          
          {/* Alert Banner */}
          <AlertBanner config={siteConfig} />
          
          {/* Main Content */}
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <RecipientDetails config={siteConfig} />
                <TransactionDetails config={siteConfig} />
                <CaseTimeline config={siteConfig} />
              </div>
              
              {/* Right Column */}
              <div className="space-y-6">
                <CaseOfficer config={siteConfig} />
                <RequiredActions config={siteConfig} />
                <ContactInfo config={siteConfig} />
                <CaseDocumentation config={siteConfig} />
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <Footer config={siteConfig} />
        </div>
      </div>
    </div>
  );
}
