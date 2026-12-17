import { useEffect, useMemo, useState } from "react";
import { Bell, Mail, Save } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import {
  ADMIN_ROLE_META,
  createDefaultNotificationPrefs,
  NOTIFICATION_OPTIONS_BY_ROLE,
} from "../../data/mockAdminData";

function ChannelSwitch({ checked, onToggle, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] ${
        checked
          ? "border-[#2563EB] bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
          : "border-slate-300 bg-slate-200 hover:bg-slate-300/80"
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-150 ${
          checked ? "translate-x-5.5" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export function PreferencesTab() {
  const { currentRole, currentUserProfile, updateCurrentPreferences } = useRole();

  const roleOptions = NOTIFICATION_OPTIONS_BY_ROLE[currentRole] || [];
  const roleLabel = ADMIN_ROLE_META[currentRole]?.label || currentRole;

  const savedPrefs = useMemo(
    () =>
      currentUserProfile?.notificationPrefs ||
      createDefaultNotificationPrefs(currentRole),
    [currentRole, currentUserProfile?.notificationPrefs]
  );

  const [draftPrefs, setDraftPrefs] = useState(() => structuredClone(savedPrefs));

  useEffect(() => {
    setDraftPrefs(structuredClone(savedPrefs));
  }, [savedPrefs]);

  const isDirty = useMemo(
    () => JSON.stringify(draftPrefs) !== JSON.stringify(savedPrefs),
    [draftPrefs, savedPrefs]
  );

  const handleToggleChannel = (itemKey, channel) => {
    setDraftPrefs((prev) => ({
      ...prev,
      [itemKey]: {
        inApp: prev[itemKey]?.inApp ?? true,
        email: prev[itemKey]?.email ?? false,
        [channel]: !prev[itemKey]?.[channel],
      },
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    updateCurrentPreferences(draftPrefs);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Tùy chọn thông báo ({roleLabel})
          </h3>
          <p className="mt-0.5 text-xs font-medium text-slate-500">
            Cấu hình kênh nhận cảnh báo nghiệp vụ trong hệ thống và qua Email theo vai trò công việc.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-[#2563EB] tabular-nums">
          {roleOptions.length} nhóm thông báo
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {roleOptions.map((item) => {
          const prefs = draftPrefs[item.key] || {
            inApp: item.defaultInApp,
            email: item.defaultEmail,
          };

          return (
            <div
              key={item.key}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-5 pt-1 sm:pt-0">
                <div className="flex items-center gap-2">
                  <Bell className="h-3.5 w-3.5 text-[#2563EB]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-700">Trong ứng dụng</span>
                  <ChannelSwitch
                    checked={Boolean(prefs.inApp)}
                    label={`${item.title} — Thông báo trong ứng dụng`}
                    onToggle={() => handleToggleChannel(item.key, "inApp")}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#0891B2]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-700">Email</span>
                  <ChannelSwitch
                    checked={Boolean(prefs.email)}
                    label={`${item.title} — Thông báo qua Email`}
                    onToggle={() => handleToggleChannel(item.key, "email")}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs font-medium text-slate-500">
          {isDirty
            ? "Có thay đổi tùy chọn chưa lưu."
            : "Tùy chọn thông báo đang áp dụng cho vai trò hiện tại."}
        </span>

        <button
          type="submit"
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
        >
          <Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Lưu tùy chọn</span>
        </button>
      </div>
    </form>
  );
}
