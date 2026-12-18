import { BookOpen, Clock, Copy, Edit3, Layers, Trash2 } from "lucide-react";
import { formatVnd, getTrackBadgeClass } from "../../data/mockLeadsData";

export function CourseCatalogGrid({
  courses,
  classes = [],
  canManage,
  canDeleteCourse = false,
  onViewSyllabus,
  onCopyZalo,
  onEditCourse,
  onDeleteCourse,
}) {
  return (
    <section aria-label="Danh mục khóa học lập trình Webapp">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {courses.map((course) => {
          const hasActiveClass = classes.some(
            (cls) =>
              cls.courseId === course.id &&
              (cls.status === "Đang học" || cls.enrolledSeats > 0)
          );

          return (
            <article
              key={course.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-150 hover:border-slate-300"
          >
            <div>
              {/* Top Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 tabular-nums">
                    {course.code}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-medium ${getTrackBadgeClass(
                      course.trackInterest
                    )}`}
                  >
                    {course.trackInterest}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 tabular-nums">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  {course.durationLabel}
                </span>
              </div>

              {/* Title & Audience */}
              <h3 className="mt-3 text-base font-semibold leading-snug text-slate-800">
                {course.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {course.targetAudience}
              </p>

              {/* Tuition Box */}
              <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <div>
                  <span className="text-xs font-medium text-slate-500">
                    Học phí niêm yết
                  </span>
                  <div className="text-lg font-bold text-slate-900 tabular-nums">
                    {formatVnd(course.tuition)}
                  </div>
                </div>
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 tabular-nums">
                  {course.installmentSummary}
                </span>
              </div>

              {/* Tech Stack Tags */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {(course.techTags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 tabular-nums">
                  <Layers className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  {course.modules?.length || 0} học phần
                </span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3.5">
              <button
                type="button"
                onClick={() => onViewSyllabus(course)}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-3 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
              >
                <BookOpen className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Xem đề cương</span>
              </button>

              <button
                type="button"
                onClick={() => onCopyZalo(course)}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
              >
                <Copy className="h-3.5 w-3.5 text-slate-500" strokeWidth={2} aria-hidden="true" />
                <span>Gửi Zalo</span>
              </button>

              {canManage && (
                <button
                  type="button"
                  onClick={() => onEditCourse(course)}
                  aria-label={`Chỉnh sửa khóa học ${course.title}`}
                  className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
                >
                  <Edit3 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Sửa</span>
                </button>
              )}

              {canDeleteCourse && onDeleteCourse && (
                <button
                  type="button"
                  disabled={hasActiveClass}
                  title={
                    hasActiveClass
                      ? "Không thể xóa khóa học đang có lớp học hoặc học viên đã đăng ký"
                      : `Xóa khóa học ${course.title}`
                  }
                  onClick={() => onDeleteCourse(course)}
                  aria-label={`Xóa khóa học ${course.title}`}
                  className="inline-flex h-9 enabled:cursor-pointer items-center justify-center gap-1 rounded-lg border border-pink-200 bg-pink-50/70 px-3 text-sm font-medium text-[#EC4899] transition-colors hover:bg-[#EC4899] hover:text-white focus-visible:outline-2 focus-visible:outline-[#EC4899] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Xóa</span>
                </button>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
