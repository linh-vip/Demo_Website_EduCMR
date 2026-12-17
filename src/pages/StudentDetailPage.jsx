import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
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
      return { icon: Award, toneClass: "border-blue-200 bg-blue-50 text-[#2563EB]" };
    case "tuition":
      return { icon: Wallet, toneClass: "border-amber-200 bg-amber-50 text-amber-600" };
    case "upsell":
      return { icon: Sparkles, toneClass: "border-emerald-200 bg-emerald-50 text-emerald-600" };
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
    transferStudentClass,
  } = useRole();

  const canViewFinance = currentRole !== "mentor";
  const canEditAcademic = currentRole === "mentor" || currentRole === "admin";
  const isAdmin = currentRole === "admin";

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

  // Emergency Class Transfer (Admin only)
  const availableTransferClasses = (activeRoleData.classes || []).filter(
    (cls) => cls.classCode !== student?.classCode
  );
  const [transferClassCode, setTransferClassCode] = useState("");
  const [transferReason, setTransferReason] = useState("");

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
    const firstAlternative = (activeRoleData.classes || []).find(
      (cls) => cls.classCode !== student.classCode
    );
    setTransferClassCode(firstAlternative?.classCode || "");
    setTransferReason("");
  }, [
    student?.id,
    student?.progressPercent,
    student?.capstoneScore,
    student?.isCapstonePhase,
    student?.classCode,
    activeRoleData.classes,
  ]);

  useEffect(() => {
    if (!canViewFinance && activeTab === "tuition") {
      setActiveTab("academic");
    }
  }, [canViewFinance, activeTab]);

  if (!student) {
    return (
      <section className="mx-auto my-6 w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <GraduationCap className="mx-auto h-9 w-9 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
          Không tìm thấy hồ sơ học viên trong phạm vi phân quyền
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Hồ sơ này không tồn tại hoặc thuộc quyền phụ trách của nhân viên Sales khác.
        </p>
        <Link
          to="/students"
          className="mt-5 inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white no-underline shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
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

  const handleEmergencyTransfer = (event) => {
    event.preventDefault();
    if (!isAdmin || !transferClassCode) {
      return;
    }
    const transferred = transferStudentClass(
      student.id,
      transferClassCode,
      transferReason
    );
    if (transferred) {
      setTransferReason("");
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/students"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 no-underline transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Quay lại Danh sách học viên</span>
        </Link>

        <span className="font-mono rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 tabular-nums shadow-sm">
          Hồ sơ 360° &bull; {student.studentCode}
        </span>
      </div>

      {/* 2-Column 360 Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Column: Overview Card */}
        <aside className="lg:col-span-4">
          <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-sm font-bold text-white"
              >
                {getInitials(student.fullName)}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-xl font-bold tracking-tight text-slate-900">
                  {student.fullName}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 text-xs font-semibold text-slate-800 tabular-nums">
                    {student.classCode}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-medium ${getTrackBadgeClass(
                      student.trackInterest
                    )}`}
                  >
                    {student.trackInterest}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress Summary */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span>Tiến độ khóa học</span>
                <span className="font-semibold tabular-nums">{student.progressPercent}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all duration-200"
                  style={{ width: `${student.progressPercent}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs font-medium text-slate-500 tabular-nums">
                <span>
                  {student.completedModules}/{student.totalModules} học phần
                </span>
                <span>Chuyên cần: {student.attendanceRate}%</span>
              </div>
            </div>

            {/* Attributes */}
            <dl className="flex flex-col gap-2.5 border-t border-slate-200 pt-3.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Số điện thoại</span>
                </dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                  {student.phone}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="truncate font-medium text-slate-700">
                  {student.email || "Chưa cập nhật"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Nền tảng</span>
                </dt>
                <dd className="font-medium text-slate-700">{student.background}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ngày nhập học</span>
                </dt>
                <dd className="font-medium text-slate-700 tabular-nums">
                  {student.enrolledAt}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Mentor phụ trách</span>
                </dt>
                <dd className="font-semibold text-slate-900">{student.mentorName}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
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
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-600 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-600 active:scale-[0.97]"
                  >
                    <BellRing className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    <span className="tabular-nums">Nhắc học phí đợt 2 ({formatVnd(remainingTuition)})</span>
                  </button>
                )}

                {student.upsellStatus === "Gợi ý Upsell" && (
                  <button
                    type="button"
                    onClick={() => setIsUpsellOpen(true)}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#EC4899] px-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#DB2777] focus-visible:outline-2 focus-visible:outline-[#EC4899] active:scale-[0.97]"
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
              className={`h-9 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
                activeTab === "academic"
                  ? "border border-cyan-200/80 bg-white font-semibold text-[#2563EB] shadow-xs"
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
              className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
                activeTab === "tuition"
                  ? "border border-cyan-200/80 bg-white font-semibold text-[#2563EB] shadow-xs"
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
              className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
                activeTab === "care"
                  ? "border border-cyan-200/80 bg-white font-semibold text-[#2563EB] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>3. Chăm sóc &amp; Upsell</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-50 px-1.5 text-xs font-medium text-[#0891B2] tabular-nums">
                {student.careLogs?.length || 0}
              </span>
            </button>
          </div>

          {/* TAB 1: Tiến độ & Đồ án */}
          {activeTab === "academic" && (
            <div className="flex flex-col gap-4">
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">
                      Đồ án cuối khóa &amp; Đánh giá chuyên môn
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {student.capstoneProjectTitle}
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2 text-right">
                    <span className="text-xs font-medium text-[#2563EB]">
                      Điểm đồ án
                    </span>
                    <div className="text-xl font-bold text-[#2563EB] tabular-nums">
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
                          className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-medium ${
                            isDone
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : isInProgress
                                ? "bg-blue-50 text-[#2563EB] border border-blue-200"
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
                  className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2 text-base font-semibold text-slate-800">
                    <ClipboardCheck className="h-4 w-4 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
                    <span>Cập nhật tiến độ &amp; điểm đồ án (Quyền {activeRoleData.roleLabel})</span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="acad-progress" className="text-xs font-medium text-slate-700">
                        Tiến độ (%)
                      </label>
                      <input
                        id="acad-progress"
                        type="number"
                        min={0}
                        max={100}
                        value={progressInput}
                        onChange={(e) => setProgressInput(e.target.value)}
                        className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="acad-score" className="text-xs font-medium text-slate-700">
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
                        className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                      />
                    </div>

                    <div className="flex items-end pb-2">
                      <label htmlFor="acad-capstone-phase" className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-800">
                        <input
                          id="acad-capstone-phase"
                          name="capstonePhase"
                          type="checkbox"
                          checked={capstonePhaseInput}
                          onChange={(e) => setCapstonePhaseInput(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                        />
                        <span>Đang làm đồ án cuối khóa</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="acad-note" className="text-xs font-medium text-slate-700">
                      Nhận xét chuyên môn của Mentor
                    </label>
                    <input
                      id="acad-note"
                      type="text"
                      value={mentorNoteInput}
                      onChange={(e) => setMentorNoteInput(e.target.value)}
                      placeholder="Ví dụ: Đã hoàn thành API giỏ hàng, chuẩn bị bảo vệ đồ án..."
                      className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
                    >
                      Lưu cập nhật học vụ
                    </button>
                  </div>
                </form>
              )}

              {/* Admin Emergency Class Transfer */}
              {isAdmin && availableTransferClasses.length > 0 && (
                <form
                  onSubmit={handleEmergencyTransfer}
                  className="flex flex-col gap-3 rounded-xl border border-pink-200/80 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2 text-base font-semibold text-slate-800">
                    <ArrowLeftRight className="h-4 w-4 text-[#EC4899]" strokeWidth={2} aria-hidden="true" />
                    <span>Chuyển lớp khẩn cấp (Đặc quyền Quản trị viên)</span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="admin-transfer-class" className="text-xs font-medium text-slate-700">
                        Lớp đích chuyển đến
                      </label>
                      <select
                        id="admin-transfer-class"
                        value={transferClassCode}
                        onChange={(e) => setTransferClassCode(e.target.value)}
                        className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                      >
                        {availableTransferClasses.map((cls) => (
                          <option key={cls.id} value={cls.classCode}>
                            {cls.classCode} • {cls.courseTitle} ({cls.enrolledSeats}/{cls.maxSeats})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="admin-transfer-reason" className="text-xs font-medium text-slate-700">
                        Lý do chuyển lớp
                      </label>
                      <input
                        id="admin-transfer-reason"
                        type="text"
                        value={transferReason}
                        onChange={(e) => setTransferReason(e.target.value)}
                        placeholder="Ví dụ: Học viên thay đổi lịch công tác cần đổi ca học..."
                        className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#EC4899] px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#DB2777] focus-visible:outline-2 focus-visible:outline-[#EC4899] active:scale-[0.97]"
                    >
                      <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Xác nhận chuyển lớp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: Học phí & Công nợ */}
          {activeTab === "tuition" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              {!canViewFinance ? (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                  <Lock className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-base font-semibold text-slate-800">
                    Thông tin Học phí &amp; Công nợ được giới hạn quyền xem
                  </h3>
                  <p className="max-w-md text-sm text-slate-600">
                    Vai trò Giảng viên chỉ được xem tiến độ chuyên môn và nhật ký chăm sóc lớp học; dữ liệu tài chính chỉ hiển thị cho Tư vấn viên, Trưởng phòng và Quản trị viên.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-slate-800">
                        Chi tiết Học phí &amp; Lịch sử đóng 2 đợt
                      </h3>
                      <p className="text-xs font-medium text-slate-500">{student.paymentMethod}</p>
                    </div>
                    <span
                      className={`inline-flex rounded-md border px-2.5 py-0.5 text-xs font-medium ${tuitionBadgeClass}`}
                    >
                      {student.tuitionStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <span className="text-xs font-medium text-slate-500">Tổng học phí</span>
                      <div className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                        {formatVnd(student.totalTuition)}
                      </div>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                      <span className="text-xs font-medium text-emerald-800">Đã thanh toán</span>
                      <div className="mt-1 text-base font-bold text-emerald-700 tabular-nums">
                        {formatVnd(student.paidAmount)}
                      </div>
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                      <span className="text-xs font-medium text-amber-800">Còn lại (Đợt 2)</span>
                      <div className="mt-1 text-base font-bold text-amber-700 tabular-nums">
                        {formatVnd(remainingTuition)}
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full border-collapse text-left text-sm text-slate-600">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                          <th className="px-4 py-3">Kỳ đóng</th>
                          <th className="px-4 py-3">Số tiền</th>
                          <th className="px-4 py-3">Hạn đóng</th>
                          <th className="px-4 py-3">Ngày thu</th>
                          <th className="px-4 py-3 text-right">Trạng thái</th>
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
                                className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${
                                  inst.status === "Đã thanh toán"
                                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                    : inst.status === "Quá hạn"
                                      ? "border-red-200 bg-red-50 text-red-700"
                                      : inst.status === "Chờ thanh toán"
                                        ? "border-amber-200 bg-amber-50 text-amber-700"
                                        : "border-slate-200 bg-slate-100 text-slate-500"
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
                    <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      {!isAdmin ? (
                        <p className="text-xs font-medium text-slate-500">
                          Thao tác xác nhận đã thu đợt 2 chỉ dành cho Quản trị viên hệ thống.
                        </p>
                      ) : (
                        <span />
                      )}

                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => remindInstallment2(student.id)}
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-600 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-600 active:scale-[0.97]"
                        >
                          <BellRing className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          <span>Tạo lịch nhắc đóng học phí</span>
                        </button>

                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => markInstallment2Paid(student.id)}
                            className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-600 active:scale-[0.97]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Xác nhận đã thu đợt 2</span>
                          </button>
                        )}
                      </div>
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
                <section className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800">
                      <Sparkles className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      <span>Đề xuất Upsell lên {student.upsellTargetTrack}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-900">
                      {student.upsellReason}
                    </p>
                  </div>

                  {student.upsellStatus === "Gợi ý Upsell" ? (
                    <button
                      type="button"
                      onClick={() => setIsUpsellOpen(true)}
                      className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-600 active:scale-[0.97]"
                    >
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Tạo cơ hội Upsell</span>
                    </button>
                  ) : (
                    <span className="inline-flex shrink-0 rounded-md border border-blue-200 bg-white px-3 py-1.5 text-xs font-medium text-[#2563EB]">
                      Đã chuyển vào phễu tư vấn nâng cao
                    </span>
                  )}
                </section>
              )}

              {/* Add Care Log Form */}
              <form
                onSubmit={handleCareSubmit}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                noValidate
              >
                <div className="flex items-center gap-2 text-base font-semibold text-slate-800">
                  <MessageSquarePlus className="h-4 w-4 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
                  <span>Ghi nhận nhật ký chăm sóc mới</span>
                </div>

                <input
                  id="care-log-title"
                  name="careTitle"
                  type="text"
                  aria-label="Tiêu đề tương tác"
                  value={careTitle}
                  onChange={(e) => {
                    setCareTitle(e.target.value);
                    setCareError("");
                  }}
                  placeholder="Ví dụ: Hỏi thăm tiến độ làm đồ án hoặc nhắc lịch hỗ trợ Mentor..."
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                />

                <textarea
                  id="care-log-note"
                  name="careNote"
                  rows={2}
                  aria-label="Nội dung chăm sóc chi tiết"
                  value={careNote}
                  onChange={(e) => setCareNote(e.target.value)}
                  placeholder="Ghi chú chi tiết phản hồi của học viên..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                />

                {careError && (
                  <p className="text-xs font-medium text-red-600" aria-live="polite">
                    {careError}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
                  >
                    Lưu nhật ký chăm sóc
                  </button>
                </div>
              </form>

              {/* Care Logs Timeline */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-3 text-base font-semibold text-slate-800">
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
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                          <span className="font-semibold text-slate-700">{log.author}</span>
                          <span className="font-mono tabular-nums">{log.timestamp}</span>
                        </div>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900">
                          {log.title}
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
