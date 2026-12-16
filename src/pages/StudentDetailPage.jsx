import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Award,
  BellRing,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Lock,
  Mail,
  MessageSquarePlus,
  Phone,
  Sparkles,
  User,
  Wallet,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useRole } from "../context/RoleContext";
import { formatVnd, getTrackBadgeClass } from "../data/mockLeadsData";
import { TUITION_BADGE_CLASSES } from "../data/mockStudentsData";
import { CreateUpsellModal } from "../components/students/CreateUpsellModal";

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

function getCareIconAndTone(type) {
  switch (type) {
    case "academic":
      return { icon: Award, toneClass: "border-blue-200 bg-blue-50 text-blue-600" };
    case "tuition":
      return { icon: Wallet, toneClass: "border-amber-200 bg-amber-50 text-amber-600" };
    case "upsell":
      return { icon: Sparkles, toneClass: "border-green-200 bg-green-50 text-green-600" };
    default:
      return {
        icon: MessageSquarePlus,
        toneClass: "border-slate-200 bg-slate-100 text-slate-600",
      };
  }
}

export function StudentDetailPage() {
  const { id } = useParams();
  const {
    currentRole,
    activeRoleData,
    remindInstallment2,
    markInstallment2Paid,
    createUpsellDeal,
    addStudentCareLog,
    updateStudentProgress,
  } = useRole();

  const canViewFinance = currentRole !== "mentor";
  const canEditAcademic = currentRole === "mentor" || currentRole === "admin";

  const students = activeRoleData.students || [];
  const student = students.find((s) => s.id === id) || null;

  const [activeTab, setActiveTab] = useState("academic");
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);

  // Care Log form
  const [careTitle, setCareTitle] = useState("");
  const [careNote, setCareNote] = useState("");
  const [careError, setCareError] = useState("");

  // Academic Edit form (Mentor/Admin)
  const [progressInput, setProgressInput] = useState(0);
  const [scoreInput, setScoreInput] = useState("");
  const [capstonePhaseInput, setCapstonePhaseInput] = useState(false);
  const [mentorNoteInput, setMentorNoteInput] = useState("");

  useEffect(() => {
    if (!student) {
      return;
    }
    setProgressInput(student.progressPercent ?? 0);
    setScoreInput(
      student.capstoneScore === null || student.capstoneScore === undefined
        ? ""
        : String(student.capstoneScore)
    );
    setCapstonePhaseInput(Boolean(student.isCapstonePhase));
    setMentorNoteInput("");
  }, [student?.id, student?.progressPercent, student?.capstoneScore, student?.isCapstonePhase]);

  useEffect(() => {
    if (!canViewFinance && activeTab === "tuition") {
      setActiveTab("academic");
    }
  }, [canViewFinance, activeTab]);

  if (!student) {
    return (
      <section className="mx-auto my-6 w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8">
        <GraduationCap className="mx-auto h-9 w-9 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <h2 className="mt-3 text-base font-bold text-slate-900">
          Không tìm thấy hồ sơ học viên trong phạm vi phân quyền
        </h2>
        <p className="mt-1.5 text-xs text-slate-500">
          Hồ sơ này không tồn tại hoặc thuộc quyền phụ trách của nhân viên Sales khác.
        </p>
        <Link
          to="/students"
          className="mt-5 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 text-[13px] font-semibold text-white no-underline hover:bg-blue-700"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Quay lại Danh sách học viên</span>
        </Link>
      </section>
    );
  }

  const remainingTuition = Math.max(
    0,
    (student.totalTuition || 0) - (student.paidAmount || 0)
  );
  const tuitionBadgeClass =
    TUITION_BADGE_CLASSES[student.tuitionStatus] ||
    "border-slate-200 bg-slate-100 text-slate-700";

  const handleCareSubmit = (event) => {
    event.preventDefault();
    if (careTitle.trim().length < 2) {
      setCareError("Vui lòng nhập tiêu đề tương tác.");
      return;
    }
    addStudentCareLog(student.id, { title: careTitle, note: careNote });
    setCareTitle("");
    setCareNote("");
    setCareError("");
  };

  const handleAcademicSubmit = (event) => {
    event.preventDefault();
    updateStudentProgress(student.id, {
      progressPercent: progressInput,
      capstoneScore: scoreInput,
      isCapstonePhase: capstonePhaseInput,
      mentorNote: mentorNoteInput,
    });
    setMentorNoteInput("");
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/students"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 no-underline transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Quay lại Danh sách học viên</span>
        </Link>

        <span className="font-mono-num rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
          Hồ sơ 360° &bull; {student.studentCode}
        </span>
      </div>

      {/* 2-Column 360 Layout */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Left Column: Overview Card */}
        <aside className="lg:col-span-4">
          <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-sm font-bold text-white"
              >
                {getInitials(student.fullName)}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-base font-bold text-slate-900">
                  {student.fullName}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-num rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 text-[11px] font-bold text-slate-800">
                    {student.classCode}
                  </span>
                  <span
                    className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${getTrackBadgeClass(
                      student.trackInterest
                    )}`}
                  >
                    {student.trackInterest}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress Summary */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Tiến độ khóa học</span>
                <span className="tabular-nums">{student.progressPercent}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all duration-200"
                  style={{ width: `${student.progressPercent}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11.5px] text-slate-500 tabular-nums">
                <span>
                  {student.completedModules}/{student.totalModules} học phần
                </span>
                <span>Chuyên cần: {student.attendanceRate}%</span>
              </div>
            </div>

            {/* Attributes */}
            <dl className="flex flex-col gap-2.5 border-t border-slate-200 pt-3.5 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Số điện thoại</span>
                </dt>
                <dd className="font-mono-num font-semibold text-slate-900">
                  {student.phone}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="truncate font-medium text-slate-800">
                  {student.email || "Chưa cập nhật"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Nền tảng</span>
                </dt>
                <dd className="font-medium text-slate-800">{student.background}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ngày nhập học</span>
                </dt>
                <dd className="font-medium text-slate-800 tabular-nums">
                  {student.enrolledAt}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Mentor phụ trách</span>
                </dt>
                <dd className="font-semibold text-slate-900">{student.mentorName}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <User className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Sales phụ trách</span>
                </dt>
                <dd className="font-semibold text-slate-900">{student.assigneeName}</dd>
              </div>
            </dl>

            {/* Quick Action CTAs */}
            {canViewFinance && (remainingTuition > 0 || student.upsellStatus === "Gợi ý Upsell") && (
              <div className="flex flex-col gap-2 border-t border-slate-200 pt-3.5">
                {remainingTuition > 0 && (
                  <button
                    type="button"
                    onClick={() => remindInstallment2(student.id)}
                    className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 text-xs font-semibold text-orange-700 transition-colors hover:bg-orange-600 hover:text-white focus-visible:outline-2 focus-visible:outline-orange-600 active:scale-[0.97]"
                  >
                    <BellRing className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>Nhắc học phí đợt 2 ({formatVnd(remainingTuition)})</span>
                  </button>
                )}

                {student.upsellStatus === "Gợi ý Upsell" && (
                  <button
                    type="button"
                    onClick={() => setIsUpsellOpen(true)}
                    className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#EC4899] to-[#DB2777] px-3 text-xs font-semibold text-white shadow-xs transition-all hover:from-[#DB2777] hover:to-[#BE185D] focus-visible:outline-2 focus-visible:outline-[#EC4899] active:scale-[0.97]"
                  >
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>Tạo cơ hội Upsell lên {student.upsellTargetTrack}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Right Column: 3 Business Tabs */}
        <div className="flex flex-col gap-4 lg:col-span-8">
          <div
            role="tablist"
            aria-label="Hồ sơ 360 học viên"
            className="grid grid-cols-1 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 sm:grid-cols-3"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "academic"}
              onClick={() => setActiveTab("academic")}
              className={`min-h-10 rounded-lg px-3 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                activeTab === "academic"
                  ? "border border-cyan-200/80 bg-white text-[#2563EB] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              1. Tiến độ &amp; Đồ án
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "tuition"}
              onClick={() => setActiveTab("tuition")}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                activeTab === "tuition"
                  ? "border border-cyan-200/80 bg-white text-[#2563EB] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {!canViewFinance && <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
              <span>2. Học phí &amp; Công nợ</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "care"}
              onClick={() => setActiveTab("care")}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                activeTab === "care"
                  ? "border border-cyan-200/80 bg-white text-[#2563EB] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>3. Chăm sóc &amp; Upsell</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-50 px-1.5 text-[11px] font-bold text-[#0891B2] tabular-nums">
                {student.careLogs?.length || 0}
              </span>
            </button>
          </div>

          {/* TAB 1: Tiến độ & Đồ án */}
          {activeTab === "academic" && (
            <div className="flex flex-col gap-4">
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[15px] font-bold text-slate-900">
                      Đồ án cuối khóa &amp; Đánh giá chuyên môn
                    </h3>
                    <p className="mt-1 text-[13px] font-medium text-slate-700">
                      {student.capstoneProjectTitle}
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2 text-right">
                    <span className="text-[11px] font-semibold text-blue-700">
                      Điểm đồ án
                    </span>
                    <div className="text-xl font-bold text-blue-800 tabular-nums">
                      {student.capstoneScore !== null && student.capstoneScore !== undefined
                        ? `${student.capstoneScore}/10`
                        : "Chưa chấm"}
                    </div>
                  </div>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {(student.modules || []).map((mod) => {
                    const isDone = mod.status === "Hoàn thành";
                    const isInProgress = mod.status === "Đang thực hiện";
                    return (
                      <li
                        key={mod.name}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-xs"
                      >
                        <span className="font-medium text-slate-800">{mod.name}</span>
                        <span
                          className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-semibold ${
                            isDone
                              ? "bg-green-100 text-green-700"
                              : isInProgress
                                ? "bg-blue-100 text-blue-700"
                                : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {mod.status}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Mentor / Admin Academic Update Box */}
              {canEditAcademic && (
                <form
                  onSubmit={handleAcademicSubmit}
                  className="flex flex-col gap-3 rounded-xl border border-blue-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <ClipboardCheck className="h-4 w-4 text-blue-600" strokeWidth={2} aria-hidden="true" />
                    <span>Cập nhật tiến độ &amp; điểm đồ án (Quyền {activeRoleData.roleLabel})</span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="acad-progress" className="text-xs font-semibold text-slate-700">
                        Tiến độ (%)
                      </label>
                      <input
                        id="acad-progress"
                        type="number"
                        min={0}
                        max={100}
                        value={progressInput}
                        onChange={(e) => setProgressInput(e.target.value)}
                        className="min-h-10 rounded-lg border border-slate-300 px-3 text-sm font-semibold tabular-nums"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="acad-score" className="text-xs font-semibold text-slate-700">
                        Điểm đồ án (0–10)
                      </label>
                      <input
                        id="acad-score"
                        type="number"
                        min={0}
                        max={10}
                        step={0.1}
                        value={scoreInput}
                        onChange={(e) => setScoreInput(e.target.value)}
                        placeholder="Chưa chấm"
                        className="min-h-10 rounded-lg border border-slate-300 px-3 text-sm font-semibold tabular-nums"
                      />
                    </div>

                    <div className="flex items-end pb-2">
                      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800">
                        <input
                          type="checkbox"
                          checked={capstonePhaseInput}
                          onChange={(e) => setCapstonePhaseInput(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 text-blue-600"
                        />
                        <span>Đang làm đồ án cuối khóa</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="acad-note" className="text-xs font-semibold text-slate-700">
                      Nhận xét chuyên môn của Mentor
                    </label>
                    <input
                      id="acad-note"
                      type="text"
                      value={mentorNoteInput}
                      onChange={(e) => setMentorNoteInput(e.target.value)}
                      placeholder="Ví dụ: Đã hoàn thành API giỏ hàng, chuẩn bị bảo vệ đồ án..."
                      className="min-h-10 rounded-lg border border-slate-300 px-3 text-xs"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex min-h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-xs font-semibold text-white shadow-xs transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] active:scale-[0.97]"
                    >
                      Lưu cập nhật học vụ
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: Học phí & Công nợ */}
          {activeTab === "tuition" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              {!canViewFinance ? (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                  <Lock className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Thông tin Học phí &amp; Công nợ được giới hạn quyền xem
                  </h3>
                  <p className="max-w-md text-xs text-slate-500">
                    Vai trò Giảng viên / Học vụ chỉ được xem tiến độ chuyên môn và nhật ký chăm sóc lớp học; dữ liệu tài chính chỉ hiển thị cho Tư vấn viên, Trưởng phòng và Quản trị viên.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-[15px] font-bold text-slate-900">
                        Chi tiết Học phí &amp; Lịch sử đóng 2 đợt
                      </h3>
                      <p className="text-xs text-slate-500">{student.paymentMethod}</p>
                    </div>
                    <span
                      className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-semibold ${tuitionBadgeClass}`}
                    >
                      {student.tuitionStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                      <span className="text-xs text-slate-500">Tổng học phí</span>
                      <div className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                        {formatVnd(student.totalTuition)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-green-200 bg-green-50/70 p-3.5">
                      <span className="text-xs text-green-800">Đã thanh toán</span>
                      <div className="mt-1 text-base font-bold text-green-700 tabular-nums">
                        {formatVnd(student.paidAmount)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-orange-200 bg-orange-50/70 p-3.5">
                      <span className="text-xs text-orange-800">Còn lại (Đợt 2)</span>
                      <div className="mt-1 text-base font-bold text-orange-700 tabular-nums">
                        {formatVnd(remainingTuition)}
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                          <th className="px-4 py-2.5">Kỳ đóng</th>
                          <th className="px-4 py-2.5">Số tiền</th>
                          <th className="px-4 py-2.5">Hạn đóng</th>
                          <th className="px-4 py-2.5">Ngày thu</th>
                          <th className="px-4 py-2.5 text-right">Trạng thái</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {(student.installments || []).map((inst) => (
                          <tr key={inst.label}>
                            <td className="px-4 py-3 font-semibold text-slate-900">
                              {inst.label}
                            </td>
                            <td className="px-4 py-3 font-bold text-slate-900 tabular-nums">
                              {inst.amount > 0 ? formatVnd(inst.amount) : "—"}
                            </td>
                            <td className="px-4 py-3 text-slate-600 tabular-nums">
                              {inst.dueDate}
                            </td>
                            <td className="px-4 py-3 text-slate-600 tabular-nums">
                              {inst.paidAt}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <span
                                className={`inline-flex rounded px-2 py-0.5 text-xs font-semibold ${
                                  inst.status === "Đã thanh toán"
                                    ? "bg-green-100 text-green-700"
                                    : inst.status === "Quá hạn"
                                      ? "bg-red-100 text-red-700"
                                      : inst.status === "Chờ thanh toán"
                                        ? "bg-amber-100 text-amber-700"
                                        : "bg-slate-100 text-slate-500"
                                }`}
                              >
                                {inst.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {remainingTuition > 0 && (
                    <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => remindInstallment2(student.id)}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-orange-300 bg-orange-50 px-3.5 text-xs font-semibold text-orange-700 transition-colors hover:bg-orange-600 hover:text-white active:scale-[0.97]"
                      >
                        <BellRing className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        <span>Tạo lịch nhắc đóng học phí</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => markInstallment2Paid(student.id)}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-green-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-green-700 active:scale-[0.97]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        <span>Xác nhận đã đóng đủ đợt 2</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* TAB 3: Chăm sóc & Upsell */}
          {activeTab === "care" && (
            <div className="flex flex-col gap-4">
              {canViewFinance && student.upsellEligible && (
                <section className="flex flex-col gap-3 rounded-xl border border-green-200 bg-green-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-green-800">
                      <Sparkles className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      <span>Đề xuất Upsell lên {student.upsellTargetTrack}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-green-900">
                      {student.upsellReason}
                    </p>
                  </div>

                  {student.upsellStatus === "Gợi ý Upsell" ? (
                    <button
                      type="button"
                      onClick={() => setIsUpsellOpen(true)}
                      className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-green-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-green-700 active:scale-[0.97]"
                    >
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Tạo cơ hội Upsell</span>
                    </button>
                  ) : (
                    <span className="inline-flex shrink-0 rounded-md border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700">
                      Đã chuyển vào phễu tư vấn nâng cao
                    </span>
                  )}
                </section>
              )}

              {/* Add Care Log Form */}
              <form
                onSubmit={handleCareSubmit}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                noValidate
              >
                <div className="flex items-center gap-2 text-[13px] font-bold text-slate-900">
                  <MessageSquarePlus className="h-4 w-4 text-blue-600" strokeWidth={2} aria-hidden="true" />
                  <span>Ghi nhận nhật ký chăm sóc mới</span>
                </div>

                <input
                  type="text"
                  aria-label="Tiêu đề tương tác"
                  value={careTitle}
                  onChange={(e) => {
                    setCareTitle(e.target.value);
                    setCareError("");
                  }}
                  placeholder="Ví dụ: Hỏi thăm tiến độ làm đồ án hoặc nhắc lịch hỗ trợ Mentor..."
                  className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15"
                />

                <textarea
                  rows={2}
                  aria-label="Nội dung chăm sóc chi tiết"
                  value={careNote}
                  onChange={(e) => setCareNote(e.target.value)}
                  placeholder="Ghi chú chi tiết phản hồi của học viên..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15"
                />

                {careError && (
                  <p className="text-xs font-medium text-red-600" aria-live="polite">
                    {careError}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-3.5 text-xs font-semibold text-white shadow-xs transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] active:scale-[0.97]"
                  >
                    Lưu nhật ký chăm sóc
                  </button>
                </div>
              </form>

              {/* Care Logs Timeline */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <h3 className="mb-3 text-[13px] font-bold text-slate-900">
                  Lịch sử chăm sóc &amp; học vụ
                </h3>

                <ol className="relative flex flex-col gap-4 border-l border-slate-200 pl-4">
                  {(student.careLogs || []).map((log) => {
                    const { icon: LogIcon, toneClass } = getCareIconAndTone(log.type);
                    return (
                      <li key={log.id} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute top-0.5 -left-[29px] flex h-6 w-6 items-center justify-center rounded-full border ${toneClass}`}
                        >
                          <LogIcon className="h-3 w-3" strokeWidth={2} />
                        </span>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500">
                          <span className="font-semibold text-slate-700">{log.author}</span>
                          <span className="font-mono-num">{log.timestamp}</span>
                        </div>
                        <p className="mt-0.5 text-[13px] font-semibold text-slate-900">
                          {log.title}
                        </p>
                        {log.note && (
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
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
      </div>

      {canViewFinance && (
        <CreateUpsellModal
          student={isUpsellOpen ? student : null}
          onClose={() => setIsUpsellOpen(false)}
          onConfirm={createUpsellDeal}
        />
      )}
    </>
  );
}
