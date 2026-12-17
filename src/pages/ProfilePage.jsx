import { useEffect, useState } from "react";
import { Bell, ShieldCheck, User } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { PersonalInfoTab } from "../components/profile/PersonalInfoTab";
import { PreferencesTab } from "../components/profile/PreferencesTab";
import { ProfileHeaderCard } from "../components/profile/ProfileHeaderCard";
import { SecurityTab } from "../components/profile/SecurityTab";

const PROFILE_TABS = [
  { id: "personal", label: "Thông tin cá nhân", icon: User },
  { id: "security", label: "Bảo mật & Phiên đăng nhập", icon: ShieldCheck },
  { id: "preferences", label: "Thông báo & Tùy chọn", icon: Bell },
];

function resolveTabFromParam(paramValue) {
  if (paramValue === "security" || paramValue === "preferences") {
    return paramValue;
  }
  return "personal";
}

export function ProfilePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(() => resolveTabFromParam(tabParam));

  useEffect(() => {
    setActiveTab(resolveTabFromParam(tabParam));
  }, [tabParam]);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "personal") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tab: tabId }, { replace: true });
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <ProfileHeaderCard />

      {/* 3 Profile Tabs */}
      <div
        role="tablist"
        aria-label="Cấu hình hồ sơ cá nhân"
        className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm"
      >
        {PROFILE_TABS.map((tab) => {
          const TabIcon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectTab(tab.id)}
              className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.98] sm:flex-initial ${
                isSelected
                  ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] font-semibold text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <TabIcon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div role="tabpanel" aria-label={PROFILE_TABS.find((t) => t.id === activeTab)?.label}>
        {activeTab === "personal" && <PersonalInfoTab />}
        {activeTab === "security" && <SecurityTab />}
        {activeTab === "preferences" && <PreferencesTab />}
      </div>
    </div>
  );
}
