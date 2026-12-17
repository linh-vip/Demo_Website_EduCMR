import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  BookOpen,
  CalendarCheck2,
  CalendarPlus,
  Clock,
  Info,
  Mail,
  MessageSquarePlus,
  Phone,
  PhoneCall,
  Target,
  User,
  X,
} from "lucide-react";
import { LEAD_STATUS_BADGE_CLASSES, LEAD_STATUSES } from "../../data/mockLeadsData";
import {
  CALL_OUTCOME_OPTIONS,
  formatDueDateLabel,
  TASK_TYPE_OPTIONS,
} from "../../data/mockTasksData";

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0) {
    return "HV";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getLogIconAndTone(type) {
  switch (type) {
    case "call":
      return { icon: PhoneCall, toneClass: "border-blue-200 bg-blue-50 text-[#2563EB]" };
    case "trial":
      return {
        icon: CalendarCheck2,
        toneClass: "border-emerald-200 bg-emerald-50 text-emerald-600",
      };
    case "assign":
      return {
        icon: ArrowLeftRight,
        toneClass: "border-amber-200 bg-amber-50 text-amber-600",
      };
    default:
      return { icon: Info, toneClass: "border-slate-200 bg-slate-100 text-slate-600" };
  }
}

export function LeadDetailDrawer({
  lead,
  canAssign,
  onClose,
  onOpenBookTrial,
  onOpenAssignLead,
  onUpdateStatus,
  onAddCallLog,
}) {
  const [activeTab, setActiveTab] = useState("profile");
  const [outcome, setOutcome] = useState(CALL_OUTCOME_OPTIONS[0]);
  const [note, setNote] = useState("");
  const [nextStatus, setNextStatus] = useState("Đang tư vấn lộ trình");
  const [createFollowUp, setCreateFollowUp] = useState(false);
  const [followUpDate, setFollowUpDate] = useState("2026-12-17");
  const [followUpTime, setFollowUpTime] = useState("15:00");
  const [followUpType, setFollowUpType] = useState("Chăm sóc sau học thử");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!lead) {
      return undefined;
    }
    setActiveTab("profile");
    setOutcome(CALL_OUTCOME_OPTIONS[0]);
    setNote("");
    setNextStatus(
      lead.status === "Mới - Chưa gọi" ? "Đang tư vấn lộ trình" : lead.status
    );
    setCreateFollowUp(false);
    setFollowUpDate("2026-12-17");
    setFollowUpTime("15:00");
    setError("");

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [lead?.id, onClose]);

  if (!lead) {
    return null;
  }

  const statusClasses =
    LEAD_STATUS_BADGE_CLASSES[lead.status] ||
    "border-slate-200 bg-slate-100 text-slate-700";

  const handleCallLogSubmit = (event) => {
    event.preventDefault();
    if (!outcome.trim()) {
      setError("Vui lòng chọn hoặc nhập kết quả cuộc gọi.");
      return;
    }
    if (createFollowUp && (!followUpDate || !followUpTime)) {
      setError("Vui lòng chọn đầy đủ ngày và giờ hẹn nhắc tiếp theo.");
      return;
    }

    onAddCallLog(lead.id, {
      outcome,
      note,
      nextStatus,
      followUp: createFollowUp
        ? {
            dueDate: followUpDate,
            time: followUpTime,
            taskType: followUpType,
            taskText: `${outcome}${note.trim() ? ` — ${note.trim()}` : ""}`,
          }
        : null,
    });

    setNote("");
    setCreateFollowUp(false);
    setError("");
  };

  return (
    <div className="fixed inset-0 z-[55] flex justify-end">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-lead-title"
        className="relative z-10 flex h-full w-full max-w-[560px] flex-col rounded-l-2xl border-l border-slate-200 bg-white shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex flex-col gap-3 border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-sm font-bold text-white"
              >
                {getInitials(lead.fullName)}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="drawer-lead-title"
                    className="truncate text-base font-semibold text-slate-800"
                  >
                    {lead.fullName}
                  </h2>
                  <span
                    className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${statusClasses}`}
                  >
                    {lead.status}
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-medium text-slate-500">
                  <span className="font-mono inline-flex items-center gap-1 text-slate-700 tabular-nums">
                    <Phone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                    {lead.phone}
                  </span>
                  <span>&bull;</span>
                  <span>{lead.trackInterest}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng ngăn kéo hồ sơ"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
            >
              <X className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenBookTrial(lead)}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-3.5 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
            >
              <CalendarPlus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Đặt lịch Học thử / Test</span>
            </button>

            {canAssign && (
              <button
                type="button"
                onClick={() => onOpenAssignLead(lead)}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Chia / Chuyển Sales</span>
              </button>
            )}
          </div>

          {/* Drawer Tabs */}
          <div
            role="tablist"
            aria-label="Chi tiết hồ sơ học viên"
            className="grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "profile"}
              onClick={() => setActiveTab("profile")}
              className={`h-8 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
                activeTab === "profile"
                  ? "border border-cyan-200/80 bg-white font-semibold text-[#2563EB] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Hồ sơ chi tiết
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "timeline"}
              onClick={() => setActiveTab("timeline")}
              className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
                activeTab === "timeline"
                  ? "border border-cyan-200/80 bg-white font-semibold text-[#2563EB] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>Nhật ký tư vấn cuộc gọi</span>
              <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cyan-50 px-1.5 text-xs font-medium text-[#0891B2] tabular-nums">
                {lead.callLogs?.length || 0}
              </span>
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto bg-slate-50/50 p-6">
          {activeTab === "profile" ? (
            <div className="flex flex-col gap-4">
              {/* Quick Status Update */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <label
                  htmlFor="drawer-lead-status"
                  className="text-xs font-medium text-slate-600"
                >
                  Cập nhật trạng thái tư vấn
                </label>
                <select
                  id="drawer-lead-status"
                  value={lead.status}
                  onChange={(e) => onUpdateStatus(lead.id, e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                >
                  {LEAD_STATUSES.map((statusOption) => (
                    <option key={statusOption} value={statusOption}>
                      {statusOption}
                    </option>
                  ))}
                </select>
              </div>

              {/* Profile Attributes */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-3 text-base font-semibold text-slate-800">
                  Thông tin đầu vào &amp; Định hướng Webapp
                </h3>
                <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Nền tảng hiện tại</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">{lead.background}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Mảng công nghệ</dt>
                    <dd className="mt-0.5 font-semibold text-[#2563EB]">{lead.trackInterest}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Nguồn tiếp nhận</dt>
                    <dd className="mt-0.5 font-medium text-slate-800">{lead.source}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Nhân viên phụ trách</dt>
                    <dd className="mt-0.5 inline-flex items-center gap-1 font-semibold text-slate-900">
                      <User className="h-3.5 w-3.5 text-slate-400" strokeWidth={2} aria-hidden="true" />
                      {lead.assigneeName}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-slate-500">Email liên hệ</dt>
                    <dd className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-slate-800">
                      <Mail className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                      {lead.email || "Chưa bổ sung email"}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-slate-500">Nghề nghiệp / Trường học</dt>
                    <dd className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-slate-800">
                      <BookOpen className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                      {lead.currentJobOrSchool}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-slate-500">Lịch học mong muốn</dt>
                    <dd className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-slate-800">
                      <Clock className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                      {lead.preferredSchedule}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-slate-500">Mục tiêu học tập</dt>
                    <dd className="mt-0.5 flex items-start gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-700">
                      <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
                      <span>{lead.goal}</span>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Trial Booking Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-800">
                    Lịch Học thử / Test đầu vào
                  </h3>
                  <button
                    type="button"
                    onClick={() => onOpenBookTrial(lead)}
                    className="text-xs font-medium text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                  >
                    {lead.trialBooking ? "Cập nhật lịch" : "+ Đặt lịch ngay"}
                  </button>
                </div>

                {lead.trialBooking ? (
                  <div className="mt-2.5 rounded-lg border border-cyan-200 bg-cyan-50/70 p-3 text-sm">
                    <div className="font-semibold text-cyan-900">
                      {lead.trialBooking.sessionType}
                    </div>
                    <div className="mt-1 text-xs font-medium text-cyan-800 tabular-nums">
                      Thời gian: {formatDueDateLabel(lead.trialBooking.date)} lúc{" "}
                      {lead.trialBooking.time} &bull; {lead.trialBooking.format}
                    </div>
                    {lead.trialBooking.note && (
                      <div className="mt-1 text-xs text-cyan-700">{lead.trialBooking.note}</div>
                    )}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-slate-600">
                    Học viên chưa có lịch học thử hoặc test tư duy. Bấm &ldquo;Đặt lịch Học thử / Test&rdquo; để xếp lịch và đồng bộ nhắc việc.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Inline Add Call Log Form */}
              <form
                onSubmit={handleCallLogSubmit}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                noValidate
              >
                <div className="flex items-center gap-2 text-base font-semibold text-slate-800">
                  <MessageSquarePlus className="h-4 w-4 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
                  <span>Ghi nhận cuộc gọi / tương tác mới</span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="log-outcome" className="text-xs font-medium text-slate-700">
                      Kết quả cuộc gọi
                    </label>
                    <select
                      id="log-outcome"
                      value={outcome}
                      onChange={(e) => {
                        setOutcome(e.target.value);
                        setError("");
                      }}
                      className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                    >
                      {CALL_OUTCOME_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="log-next-status" className="text-xs font-medium text-slate-700">
                      Trạng thái sau cuộc gọi
                    </label>
                    <select
                      id="log-next-status"
                      value={nextStatus}
                      onChange={(e) => setNextStatus(e.target.value)}
                      className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                    >
                      {LEAD_STATUSES.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="log-note" className="text-xs font-medium text-slate-700">
                    Nội dung trao đổi chi tiết
                  </label>
                  <textarea
                    id="log-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ghi chú nhu cầu học viên, mức độ quan tâm học phí hoặc lịch bận..."
                    className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  />
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <label htmlFor="lead-log-followup-toggle" className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-800">
                    <input
                      id="lead-log-followup-toggle"
                      name="createFollowUp"
                      type="checkbox"
                      checked={createFollowUp}
                      onChange={(e) => setCreateFollowUp(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                    />
                    <span>Thêm vào lịch nhắc công việc</span>
                  </label>

                  {createFollowUp && (
                    <div className="mt-2.5 grid grid-cols-1 gap-2 border-t border-slate-200 pt-2.5 sm:grid-cols-3">
                      <input
                        id="lead-log-followup-date"
                        name="followUpDate"
                        type="date"
                        aria-label="Ngày hẹn Follow-up"
                        value={followUpDate}
                        onChange={(e) => setFollowUpDate(e.target.value)}
                        className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                      />
                      <input
                        id="lead-log-followup-time"
                        name="followUpTime"
                        type="time"
                        aria-label="Giờ hẹn Follow-up"
                        value={followUpTime}
                        onChange={(e) => setFollowUpTime(e.target.value)}
                        className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                      />
                      <select
                        id="lead-log-followup-type"
                        name="followUpType"
                        aria-label="Loại nghiệp vụ Follow-up"
                        value={followUpType}
                        onChange={(e) => setFollowUpType(e.target.value)}
                        className="h-9 rounded-lg border border-slate-300 bg-white px-2 text-xs focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                      >
                        {TASK_TYPE_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-600" aria-live="polite">
                    {error}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
                  >
                    Lưu nhật ký tư vấn
                  </button>
                </div>
              </form>

              {/* Timeline List */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-3 text-base font-semibold text-slate-800">
                  Lịch sử tương tác &amp; Chăm sóc
                </h3>

                <ol className="relative flex flex-col gap-4 border-l border-slate-200 pl-4">
                  {(lead.callLogs || []).map((log) => {
                    const { icon: LogIcon, toneClass } = getLogIconAndTone(log.type);
                    return (
                      <li key={log.id} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute top-0.5 -left-[29px] flex h-6 w-6 items-center justify-center rounded-full border ${toneClass}`}
                        >
                          <LogIcon className="h-3 w-3" strokeWidth={2} />
                        </span>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                          <span className="font-semibold text-slate-700">{log.author}</span>
                          <span className="font-mono tabular-nums">{log.timestamp}</span>
                        </div>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900">
                          {log.outcome}
                        </p>
                        {log.note && (
                          <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                            {log.note}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
