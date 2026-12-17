import { useMemo, useState } from "react";
import { Lock, Plus, ShieldCheck } from "lucide-react";
import { normalizeVietnameseText, useRole } from "../context/RoleContext";
import { formatVnd } from "../data/mockLeadsData";
import { CourseCatalogGrid } from "../components/courses/CourseCatalogGrid";
import { CourseSyllabusModal } from "../components/courses/CourseSyllabusModal";
import { ClassScheduleTable } from "../components/courses/ClassScheduleTable";
import { CourseAdminModal } from "../components/courses/CourseAdminModal";

export function CoursesClassesPage() {
  const {
    currentRole,
    activeRoleData,
    searchQuery,
    reserveSeatForLead,
    saveCourse,
    deleteCourse,
    saveClass,
    showToast,
  } = useRole();

  const [activeTab, setActiveTab] = useState("courses");
  const [syllabusCourse, setSyllabusCourse] = useState(null);
  const [adminModalState, setAdminModalState] = useState({
    isOpen: false,
    mode: "course",
    editingCourse: null,
    editingClass: null,
  });

  const canManageCourses = currentRole === "admin" || currentRole === "mentor";
  const canDeleteCourse = currentRole === "admin";
  const canReserveSeat = currentRole !== "mentor";

  const courses = activeRoleData.courses || [];
  const classes = activeRoleData.classes || [];
  const leads = activeRoleData.leads || [];

  const filteredCourses = useMemo(() => {
    const query = normalizeVietnameseText(searchQuery.trim());
    if (!query) {
      return courses;
    }
    return courses.filter((crs) =>
      normalizeVietnameseText(
        `${crs.code} ${crs.title} ${crs.trackInterest} ${(crs.techTags || []).join(" ")}`
      ).includes(query)
    );
  }, [courses, searchQuery]);

  const filteredClasses = useMemo(() => {
    const query = normalizeVietnameseText(searchQuery.trim());
    if (!query) {
      return classes;
    }
    return classes.filter((cls) =>
      normalizeVietnameseText(
        `${cls.classCode} ${cls.courseTitle} ${cls.trackInterest} ${cls.mentorName} ${cls.format}`
      ).includes(query)
    );
  }, [classes, searchQuery]);

  const copyTextToClipboard = async (text, titleLabel, descLabel) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      showToast(titleLabel, descLabel, "success");
    } catch {
      showToast(titleLabel, descLabel, "info");
    }
  };

  const handleCopySyllabusZalo = (course) => {
    const modulesText = (course.modules || [])
      .map((m) => `• ${m.title} (${m.sessions} buổi): ${m.tech}`)
      .join("\n");
    const zaloText = `📘 LỘ TRÌNH: ${course.title}\n⏱ Thời lượng: ${course.durationLabel}\n💰 Học phí: ${formatVnd(
      course.tuition
    )} (${course.installmentSummary})\n\n📚 NỘI DUNG HỌC PHẦN:\n${modulesText}\n\n🎯 ĐỒ ÁN ĐẦU RA: ${
      course.capstoneOutput
    }`;
    copyTextToClipboard(
      zaloText,
      "Đã sao chép lộ trình gửi Zalo",
      `Đề cương khóa "${course.title}" đã sẵn sàng dán vào Zalo tư vấn.`
    );
  };

  const handleCopyQuoteZalo = (text, courseTitle) => {
    copyTextToClipboard(
      text,
      "Đã sao chép bảng tính học phí gửi Zalo",
      `Báo giá chi tiết cho khóa "${courseTitle}" đã được sao chép.`
    );
  };

  return (
    <>
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Khóa học &amp; Lớp lập trình Webapp
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Tra cứu đề cương, tính nhanh trả góp 0% và đồng bộ sĩ số lớp với luồng Chốt nhập học
          </p>
        </div>

        {canManageCourses && (
          <button
            type="button"
            onClick={() =>
              setAdminModalState({
                isOpen: true,
                mode: activeTab === "classes" ? "class" : "course",
                editingCourse: null,
                editingClass: null,
              })
            }
            className="inline-flex h-10 items-center justify-center gap-1.5 self-start rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:self-auto"
          >
            <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Thêm Khóa học / Mở lớp</span>
          </button>
        )}
      </section>

      {/* Role Info Banner */}
      <div
        role="note"
        className={`flex items-start gap-2.5 rounded-xl border px-5 py-3.5 text-sm leading-relaxed shadow-sm ${
          canManageCourses
            ? "border-blue-200 bg-blue-50/75 text-blue-900"
            : "border-slate-200 bg-white text-slate-600"
        }`}
      >
        {canManageCourses ? (
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" strokeWidth={2} aria-hidden="true" />
        )}
        <span>
          {canManageCourses ? (
            <>
              <strong>Chế độ Quản trị Đào tạo ({activeRoleData.roleLabel}):</strong> Bạn có
              quyền thêm/chỉnh sửa danh mục Khóa học, cập nhật đề cương và mở Lớp khai giảng mới.
            </>
          ) : (
            <>
              Thông tin học phí và sĩ số lớp được cập nhật trực tiếp từ Phòng Đào tạo.
            </>
          )}
        </span>
      </div>

      {/* 2 Switching Tabs */}
      <div
        role="tablist"
        aria-label="Chuyển đổi Danh mục Khóa học và Lịch Khai giảng"
        className="grid grid-cols-1 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 sm:inline-flex sm:self-start"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "courses"}
          onClick={() => setActiveTab("courses")}
          className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
            activeTab === "courses"
              ? "border border-cyan-200/80 bg-white font-semibold text-[#2563EB] shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <span>Danh mục Khóa học &amp; Đề cương</span>
          <span
            className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium tabular-nums ${
              activeTab === "courses"
                ? "bg-cyan-50 text-[#0891B2]"
                : "bg-slate-200/80 text-slate-600"
            }`}
          >
            {filteredCourses.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "classes"}
          onClick={() => setActiveTab("classes")}
          className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
            activeTab === "classes"
              ? "border border-cyan-200/80 bg-white font-semibold text-[#2563EB] shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <span>Lịch Khai giảng &amp; Sĩ số lớp</span>
          <span
            className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium tabular-nums ${
              activeTab === "classes"
                ? "bg-cyan-50 text-[#0891B2]"
                : "bg-slate-200/80 text-slate-600"
            }`}
          >
            {filteredClasses.length}
          </span>
        </button>
      </div>

      {activeTab === "courses" ? (
        <CourseCatalogGrid
          courses={filteredCourses}
          classes={classes}
          canManage={canManageCourses}
          canDeleteCourse={canDeleteCourse}
          onViewSyllabus={(course) => setSyllabusCourse(course)}
          onCopyZalo={handleCopySyllabusZalo}
          onEditCourse={(course) =>
            setAdminModalState({
              isOpen: true,
              mode: "course",
              editingCourse: course,
              editingClass: null,
            })
          }
          onDeleteCourse={(course) => deleteCourse(course.id)}
        />
      ) : (
        <ClassScheduleTable
          classes={filteredClasses}
          leads={leads}
          canReserveSeat={canReserveSeat}
          canManage={canManageCourses}
          onReserveSeat={reserveSeatForLead}
          onEditClass={(cls) =>
            setAdminModalState({
              isOpen: true,
              mode: "class",
              editingCourse: null,
              editingClass: cls,
            })
          }
        />
      )}

      <CourseSyllabusModal
        course={syllabusCourse}
        onClose={() => setSyllabusCourse(null)}
        onCopyQuote={handleCopyQuoteZalo}
      />

      {canManageCourses && (
        <CourseAdminModal
          isOpen={adminModalState.isOpen}
          initialMode={adminModalState.mode}
          editingCourse={adminModalState.editingCourse}
          editingClass={adminModalState.editingClass}
          courses={courses}
          classes={classes}
          canDeleteCourse={canDeleteCourse}
          onClose={() =>
            setAdminModalState({
              isOpen: false,
              mode: "course",
              editingCourse: null,
              editingClass: null,
            })
          }
          onSaveCourse={saveCourse}
          onDeleteCourse={deleteCourse}
          onSaveClass={saveClass}
        />
      )}
    </>
  );
}
