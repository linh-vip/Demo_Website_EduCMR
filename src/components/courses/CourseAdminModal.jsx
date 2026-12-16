import { useEffect, useRef, useState } from "react";
import { Plus, Save, X } from "lucide-react";
import { LEAD_TRACKS } from "../../data/mockLeadsData";
import { MENTOR_LIST } from "../../data/mockTrialsData";

const CLASS_FORMATS = [
  "Hybrid (Offline Q.1 + Zoom)",
  "Offline Cơ sở 1 (Q.1)",
  "Offline Cơ sở 2 (Q.3)",
  "Online Zoom",
];

const CLASS_STATUSES = ["Đang tuyển sinh", "Sắp khai giảng", "Đang học", "Đã đầy"];

export function CourseAdminModal({
  isOpen,
  initialMode = "course",
  editingCourse = null,
  editingClass = null,
  courses = [],
  onClose,
  onSaveCourse,
  onSaveClass,
}) {
  const isEditingCourse = Boolean(editingCourse);
  const isEditingClass = Boolean(editingClass);

  const [entityType, setEntityType] = useState(initialMode);

  // Course state
  const [courseForm, setCourseForm] = useState({
    code: "",
    title: "",
    trackInterest: LEAD_TRACKS[0],
    durationLabel: "4 tháng • 32 buổi",
    tuition: 15000000,
    installmentSummary: "Trả góp 0% (6 kỳ) • Chia 2 đợt",
    targetAudience: "",
    capstoneOutput: "",
    techTags: "ReactJS, TypeScript, Tailwind CSS",
  });

  // Class state
  const [classForm, setClassForm] = useState({
    classCode: "",
    courseId: courses[0]?.id || "",
    startDate: "28/12/2026",
    schedule: "Tối T2 - T4 - T6 (19:30 - 21:30)",
    format: CLASS_FORMATS[0],
    mentorName: MENTOR_LIST[0],
    maxSeats: 20,
    enrolledSeats: 0,
    status: "Đang tuyển sinh",
  });

  const [error, setError] = useState("");
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    setError("");

    if (editingCourse) {
      setEntityType("course");
      setCourseForm({
        code: editingCourse.code,
        title: editingCourse.title,
        trackInterest: editingCourse.trackInterest,
        durationLabel: editingCourse.durationLabel,
        tuition: editingCourse.tuition,
        installmentSummary: editingCourse.installmentSummary,
        targetAudience: editingCourse.targetAudience,
        capstoneOutput: editingCourse.capstoneOutput,
        techTags: (editingCourse.techTags || []).join(", "),
      });
    } else if (editingClass) {
      setEntityType("class");
      setClassForm({
        classCode: editingClass.classCode,
        courseId: editingClass.courseId || courses[0]?.id || "",
        startDate: editingClass.startDate,
        schedule: editingClass.schedule,
        format: editingClass.format,
        mentorName: editingClass.mentorName,
        maxSeats: editingClass.maxSeats,
        enrolledSeats: editingClass.enrolledSeats,
        status: editingClass.status,
      });
    } else {
      setEntityType(initialMode);
      setCourseForm({
        code: "",
        title: "",
        trackInterest: LEAD_TRACKS[0],
        durationLabel: "4 tháng • 32 buổi",
        tuition: 15000000,
        installmentSummary: "Trả góp 0% (6 kỳ) • Chia 2 đợt",
        targetAudience: "",
        capstoneOutput: "",
        techTags: "ReactJS, TypeScript, Tailwind CSS",
      });
      setClassForm({
        classCode: "",
        courseId: courses[0]?.id || "",
        startDate: "28/12/2026",
        schedule: "Tối T2 - T4 - T6 (19:30 - 21:30)",
        format: CLASS_FORMATS[0],
        mentorName: MENTOR_LIST[0],
        maxSeats: 20,
        enrolledSeats: 0,
        status: "Đang tuyển sinh",
      });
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
  }, [isOpen, initialMode, editingCourse, editingClass, courses, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    if (entityType === "course") {
      if (courseForm.code.trim().length < 2 || courseForm.title.trim().length < 4) {
        setError("Vui lòng nhập đầy đủ Mã khóa và Tên khóa học.");
        return;
      }
      onSaveCourse({
        ...courseForm,
        id: editingCourse?.id || null,
        modules: editingCourse?.modules || null,
      });
      onClose();
      return;
    }

    if (classForm.classCode.trim().length < 2 || !classForm.startDate.trim()) {
      setError("Vui lòng nhập đầy đủ Mã lớp và Ngày khai giảng.");
      return;
    }
    onSaveClass({
      ...classForm,
      id: editingClass?.id || null,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-admin-title"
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
            <h2 id="course-admin-title" className="text-[15.5px] font-bold text-slate-900">
              {isEditingCourse
                ? "Chỉnh sửa Khóa học Webapp"
                : isEditingClass
                  ? "Chỉnh sửa Lớp khai giảng"
                  : "Quản trị Khóa học & Mở lớp mới"}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              Quyền Admin / Học vụ — Cập nhật đồng bộ toàn hệ thống EduCRM.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:h-8 lg:w-8"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-[18px]" noValidate>
          {!isEditingCourse && !isEditingClass && (
            <div className="grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setEntityType("course");
                  setError("");
                }}
                className={`min-h-9 rounded-md text-xs font-semibold transition-colors ${
                  entityType === "course"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                + Thêm Khóa học mới
              </button>
              <button
                type="button"
                onClick={() => {
                  setEntityType("class");
                  setError("");
                }}
                className={`min-h-9 rounded-md text-xs font-semibold transition-colors ${
                  entityType === "class"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                + Mở Lớp khai giảng
              </button>
            </div>
          )}

          {entityType === "course" ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label htmlFor="admin-crs-code" className="text-xs font-semibold text-slate-900">
                  Mã khóa học <span className="text-red-600">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="admin-crs-code"
                  type="text"
                  value={courseForm.code}
                  onChange={(e) => setCourseForm((p) => ({ ...p, code: e.target.value }))}
                  placeholder="VD: NEXT-PRO"
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-crs-track" className="text-xs font-semibold text-slate-900">
                  Mảng công nghệ
                </label>
                <select
                  id="admin-crs-track"
                  value={courseForm.trackInterest}
                  onChange={(e) =>
                    setCourseForm((p) => ({ ...p, trackInterest: e.target.value }))
                  }
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                >
                  {LEAD_TRACKS.map((track) => (
                    <option key={track} value={track}>
                      {track}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="admin-crs-title" className="text-xs font-semibold text-slate-900">
                  Tên khóa học <span className="text-red-600">*</span>
                </label>
                <input
                  id="admin-crs-title"
                  type="text"
                  value={courseForm.title}
                  onChange={(e) => setCourseForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="VD: Next.js 15 & Fullstack Production"
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-crs-duration" className="text-xs font-semibold text-slate-900">
                  Thời lượng
                </label>
                <input
                  id="admin-crs-duration"
                  type="text"
                  value={courseForm.durationLabel}
                  onChange={(e) =>
                    setCourseForm((p) => ({ ...p, durationLabel: e.target.value }))
                  }
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-crs-tuition" className="text-xs font-semibold text-slate-900">
                  Học phí (VNĐ)
                </label>
                <input
                  id="admin-crs-tuition"
                  type="number"
                  min={0}
                  step={500000}
                  value={courseForm.tuition}
                  onChange={(e) =>
                    setCourseForm((p) => ({ ...p, tuition: Number(e.target.value) }))
                  }
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px] tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="admin-crs-tags" className="text-xs font-semibold text-slate-900">
                  Công nghệ chính (ngăn cách dấu phẩy)
                </label>
                <input
                  id="admin-crs-tags"
                  type="text"
                  value={courseForm.techTags}
                  onChange={(e) => setCourseForm((p) => ({ ...p, techTags: e.target.value }))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="admin-crs-audience" className="text-xs font-semibold text-slate-900">
                  Đối tượng mục tiêu
                </label>
                <input
                  id="admin-crs-audience"
                  type="text"
                  value={courseForm.targetAudience}
                  onChange={(e) =>
                    setCourseForm((p) => ({ ...p, targetAudience: e.target.value }))
                  }
                  placeholder="Mô tả ngắn đối tượng học viên phù hợp..."
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="admin-crs-capstone" className="text-xs font-semibold text-slate-900">
                  Đồ án đầu ra
                </label>
                <input
                  id="admin-crs-capstone"
                  type="text"
                  value={courseForm.capstoneOutput}
                  onChange={(e) =>
                    setCourseForm((p) => ({ ...p, capstoneOutput: e.target.value }))
                  }
                  placeholder="Sản phẩm Webapp học viên đạt được sau khóa..."
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label htmlFor="admin-cls-code" className="text-xs font-semibold text-slate-900">
                  Mã lớp khai giảng <span className="text-red-600">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="admin-cls-code"
                  type="text"
                  value={classForm.classCode}
                  onChange={(e) => setClassForm((p) => ({ ...p, classCode: e.target.value }))}
                  placeholder="VD: FS-K37"
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-cls-course" className="text-xs font-semibold text-slate-900">
                  Thuộc khóa học
                </label>
                <select
                  id="admin-cls-course"
                  value={classForm.courseId}
                  onChange={(e) => setClassForm((p) => ({ ...p, courseId: e.target.value }))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                >
                  {courses.map((crs) => (
                    <option key={crs.id} value={crs.id}>
                      {crs.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-cls-start" className="text-xs font-semibold text-slate-900">
                  Ngày khai giảng <span className="text-red-600">*</span>
                </label>
                <input
                  id="admin-cls-start"
                  type="text"
                  value={classForm.startDate}
                  onChange={(e) => setClassForm((p) => ({ ...p, startDate: e.target.value }))}
                  placeholder="DD/MM/YYYY"
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px] tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-cls-schedule" className="text-xs font-semibold text-slate-900">
                  Lịch học hàng tuần
                </label>
                <input
                  id="admin-cls-schedule"
                  type="text"
                  value={classForm.schedule}
                  onChange={(e) => setClassForm((p) => ({ ...p, schedule: e.target.value }))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-cls-format" className="text-xs font-semibold text-slate-900">
                  Hình thức học
                </label>
                <select
                  id="admin-cls-format"
                  value={classForm.format}
                  onChange={(e) => setClassForm((p) => ({ ...p, format: e.target.value }))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                >
                  {CLASS_FORMATS.map((fmt) => (
                    <option key={fmt} value={fmt}>
                      {fmt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-cls-mentor" className="text-xs font-semibold text-slate-900">
                  Mentor phụ trách
                </label>
                <select
                  id="admin-cls-mentor"
                  value={classForm.mentorName}
                  onChange={(e) => setClassForm((p) => ({ ...p, mentorName: e.target.value }))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                >
                  {MENTOR_LIST.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-cls-max" className="text-xs font-semibold text-slate-900">
                  Sĩ số tối đa
                </label>
                <input
                  id="admin-cls-max"
                  type="number"
                  min={1}
                  value={classForm.maxSeats}
                  onChange={(e) =>
                    setClassForm((p) => ({ ...p, maxSeats: Number(e.target.value) }))
                  }
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px] tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="admin-cls-enrolled" className="text-xs font-semibold text-slate-900">
                  Đã đăng ký
                </label>
                <input
                  id="admin-cls-enrolled"
                  type="number"
                  min={0}
                  value={classForm.enrolledSeats}
                  onChange={(e) =>
                    setClassForm((p) => ({ ...p, enrolledSeats: Number(e.target.value) }))
                  }
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px] tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="admin-cls-status" className="text-xs font-semibold text-slate-900">
                  Trạng thái lớp
                </label>
                <select
                  id="admin-cls-status"
                  value={classForm.status}
                  onChange={(e) => setClassForm((p) => ({ ...p, status: e.target.value }))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 text-[13px]"
                >
                  {CLASS_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {error && (
            <p className="text-xs font-medium text-red-600" aria-live="polite">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 pt-1.5 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-900 hover:bg-slate-100"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-xs font-semibold text-white shadow-xs transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] active:scale-[0.97]"
            >
              {isEditingCourse || isEditingClass ? (
                <Save className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              )}
              <span>
                {isEditingCourse || isEditingClass ? "Lưu thay đổi" : "Xác nhận tạo mới"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
