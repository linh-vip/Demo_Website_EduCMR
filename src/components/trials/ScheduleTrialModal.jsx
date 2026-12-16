import { useEffect, useRef, useState } from "react";
import { CalendarPlus, X } from "lucide-react";
import { LEAD_BACKGROUNDS, LEAD_TRACKS } from "../../data/mockLeadsData";
import { TODAY_DATE } from "../../data/mockTasksData";
import {
  MENTOR_LIST,
  TRIAL_CATEGORIES,
  TRIAL_FORMAT_OPTIONS,
} from "../../data/mockTrialsData";

export function ScheduleTrialModal({
  isOpen,
  mode = "create",
  initialCategory = "demo",
  rescheduleTarget = null,
  leads = [],
  onClose,
  onCreate,
  onReschedule,
}) {
  const isReschedule = mode === "reschedule" && Boolean(rescheduleTarget);

  const [leadId, setLeadId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [background, setBackground] = useState(LEAD_BACKGROUNDS[0]);
  const [trackInterest, setTrackInterest] = useState(LEAD_TRACKS[0]);
  const [category, setCategory] = useState(initialCategory);
  const [sessionTitle, setSessionTitle] = useState("");
  const [date, setDate] = useState(TODAY_DATE);
  const [time, setTime] = useState("19:00");
  const [format, setFormat] = useState(TRIAL_FORMAT_OPTIONS[0]);
  const [meetingLink, setMeetingLink] = useState("");
  const [mentorName, setMentorName] = useState(MENTOR_LIST[0]);
  const [errors, setErrors] = useState({});

  const firstInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    if (isReschedule && rescheduleTarget) {
      setCategory(rescheduleTarget.category);
      setSessionTitle(rescheduleTarget.sessionTitle);
      setDate(rescheduleTarget.date || TODAY_DATE);
      setTime(rescheduleTarget.time || "19:00");
      setFormat(rescheduleTarget.format || TRIAL_FORMAT_OPTIONS[0]);
      setMeetingLink(rescheduleTarget.meetingLink || "");
      setMentorName(rescheduleTarget.mentorName || MENTOR_LIST[0]);
      setErrors({});
    } else {
      const defaultLead = leads[0] || null;
      setLeadId(defaultLead ? defaultLead.id : "");
      setStudentName("");
      setPhone("");
      setBackground(defaultLead ? defaultLead.background : LEAD_BACKGROUNDS[0]);
      setTrackInterest(defaultLead ? defaultLead.trackInterest : LEAD_TRACKS[0]);
      setCategory(initialCategory);
      setSessionTitle(
        initialCategory === "test"
          ? "Test tư duy lập trình & Phỏng vấn 1-1"
          : "Lớp học thử Webapp thực chiến"
      );
      setDate(TODAY_DATE);
      setTime("19:00");
      setFormat(TRIAL_FORMAT_OPTIONS[0]);
      setMeetingLink("https://meet.google.com/kqx-vbnm-tpa");
      setMentorName(MENTOR_LIST[0]);
      setErrors({});
    }

    const frame = window.requestAnimationFrame(() => {
      firstInputRef.current?.focus();
    });
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isReschedule, rescheduleTarget, initialCategory, leads, onClose]);

  if (!isOpen) {
    return null;
  }

  const hasAvailableLeads = leads.length > 0;
  const usingManualStudent = !hasAvailableLeads || leadId === "__manual__";

  const handleLeadSelectChange = (nextLeadId) => {
    setLeadId(nextLeadId);
    const found = leads.find((l) => l.id === nextLeadId);
    if (found) {
      setBackground(found.background);
      setTrackInterest(found.trackInterest);
    }
    setErrors({});
  };

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    setSessionTitle(
      nextCat === "test"
        ? "Test tư duy lập trình & Phỏng vấn 1-1"
        : "Lớp học thử Webapp thực chiến"
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!date) {
      nextErrors.date = "Vui lòng chọn ngày hẹn.";
    }
    if (!time) {
      nextErrors.time = "Vui lòng chọn giờ hẹn.";
    }

    if (isReschedule) {
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }
      onReschedule(rescheduleTarget.id, {
        date,
        time,
        format,
        meetingLink,
        mentorName,
      });
      onClose();
      return;
    }

    if (usingManualStudent) {
      if (studentName.trim().length < 2) {
        nextErrors.studentName = "Vui lòng nhập họ tên học viên.";
      }
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 9 || digits.length > 11) {
        nextErrors.phone = "Số điện thoại cần từ 9 đến 11 chữ số.";
      }
    }

    if (sessionTitle.trim().length < 3) {
      nextErrors.sessionTitle = "Vui lòng nhập tên buổi học / bài test.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onCreate({
      leadId: usingManualStudent ? null : leadId,
      studentName,
      phone,
      background,
      trackInterest,
      category,
      sessionTitle,
      date,
      time,
      format,
      meetingLink,
      mentorName,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-trial-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="schedule-trial-title" className="text-[15.5px] font-bold text-slate-900">
              {isReschedule
                ? "Dời lịch Học thử / Test đầu vào"
                : "Đăng ký Lớp học thử trải nghiệm & Test đầu vào"}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {isReschedule
                ? `${rescheduleTarget.studentName} (${rescheduleTarget.phone})`
                : "Lịch mới sẽ tự động đồng bộ sang Lead, Lịch nhắc việc và KPI."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:h-8 lg:w-8"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-[18px]" noValidate>
          {!isReschedule && (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="trial-category" className="text-[12.5px] font-semibold text-slate-900">
                    Phân loại lịch hẹn
                  </label>
                  <select
                    ref={firstInputRef}
                    id="trial-category"
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
                  >
                    {TRIAL_CATEGORIES.map((cat) => (
                      <option key={cat.key} value={cat.key}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {hasAvailableLeads && (
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="trial-lead-select" className="text-[12.5px] font-semibold text-slate-900">
                      Chọn học viên (Lead)
                    </label>
                    <select
                      id="trial-lead-select"
                      value={leadId}
                      onChange={(e) => handleLeadSelectChange(e.target.value)}
                      className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
                    >
                      {leads.map((lead) => (
                        <option key={lead.id} value={lead.id}>
                          {lead.fullName} ({lead.phone})
                        </option>
                      ))}
                      <option value="__manual__">+ Nhập thông tin học viên khác</option>
                    </select>
                  </div>
                )}
              </div>

              {usingManualStudent && (
                <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="trial-manual-name" className="text-xs font-semibold text-slate-800">
                      Họ tên học viên <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="trial-manual-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        setErrors((prev) => ({ ...prev, studentName: "" }));
                      }}
                      placeholder="Ví dụ: Nguyễn Minh Anh"
                      className="min-h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-[13px]"
                    />
                    {errors.studentName && (
                      <span className="text-[11px] font-medium text-red-600" aria-live="polite">
                        {errors.studentName}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="trial-manual-phone" className="text-xs font-semibold text-slate-800">
                      Số điện thoại <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="trial-manual-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((prev) => ({ ...prev, phone: "" }));
                      }}
                      placeholder="0905.112.334"
                      className="min-h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-[13px] tabular-nums"
                    />
                    {errors.phone && (
                      <span className="text-[11px] font-medium text-red-600" aria-live="polite">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="trial-manual-bg" className="text-xs font-semibold text-slate-800">
                      Nền tảng
                    </label>
                    <select
                      id="trial-manual-bg"
                      value={background}
                      onChange={(e) => setBackground(e.target.value)}
                      className="min-h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-[13px]"
                    >
                      {LEAD_BACKGROUNDS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="trial-manual-track" className="text-xs font-semibold text-slate-800">
                      Mảng Webapp
                    </label>
                    <select
                      id="trial-manual-track"
                      value={trackInterest}
                      onChange={(e) => setTrackInterest(e.target.value)}
                      className="min-h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-[13px]"
                    >
                      {LEAD_TRACKS.map((track) => (
                        <option key={track} value={track}>
                          {track}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label htmlFor="trial-session-title" className="text-[12.5px] font-semibold text-slate-900">
                  Tên buổi học thử / Bài test <span className="text-red-600">*</span>
                </label>
                <input
                  id="trial-session-title"
                  type="text"
                  value={sessionTitle}
                  onChange={(e) => {
                    setSessionTitle(e.target.value);
                    setErrors((prev) => ({ ...prev, sessionTitle: "" }));
                  }}
                  className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
                />
                {errors.sessionTitle && (
                  <span className="text-[11.5px] font-medium text-red-600" aria-live="polite">
                    {errors.sessionTitle}
                  </span>
                )}
              </div>
            </>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="trial-date-input" className="text-[12.5px] font-semibold text-slate-900">
                Ngày tham gia <span className="text-red-600">*</span>
              </label>
              <input
                ref={isReschedule ? firstInputRef : undefined}
                id="trial-date-input"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setErrors((prev) => ({ ...prev, date: "" }));
                }}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
              {errors.date && (
                <span className="text-[11.5px] font-medium text-red-600" aria-live="polite">
                  {errors.date}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="trial-time-input" className="text-[12.5px] font-semibold text-slate-900">
                Giờ bắt đầu <span className="text-red-600">*</span>
              </label>
              <input
                id="trial-time-input"
                type="time"
                value={time}
                onChange={(e) => {
                  setTime(e.target.value);
                  setErrors((prev) => ({ ...prev, time: "" }));
                }}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
              {errors.time && (
                <span className="text-[11.5px] font-medium text-red-600" aria-live="polite">
                  {errors.time}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="trial-format-select" className="text-[12.5px] font-semibold text-slate-900">
                Hình thức
              </label>
              <select
                id="trial-format-select"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                {TRIAL_FORMAT_OPTIONS.map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {fmt}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="trial-mentor-select" className="text-[12.5px] font-semibold text-slate-900">
                Mentor phụ trách
              </label>
              <select
                id="trial-mentor-select"
                value={mentorName}
                onChange={(e) => setMentorName(e.target.value)}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                {MENTOR_LIST.map((mentor) => (
                  <option key={mentor} value={mentor}>
                    {mentor}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="trial-meeting-link" className="text-[12.5px] font-semibold text-slate-900">
              Link Google Meet / Phòng học Offline
            </label>
            <input
              id="trial-meeting-link"
              type="text"
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
              placeholder="https://meet.google.com/..."
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1.5 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              <CalendarPlus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>{isReschedule ? "Lưu lịch hẹn mới" : "Đăng ký lịch hẹn"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
