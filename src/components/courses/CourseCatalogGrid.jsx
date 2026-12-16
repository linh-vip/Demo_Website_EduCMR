import { BookOpen, Clock, Copy, Edit3, Layers } from "lucide-react";
import { formatVnd, getTrackBadgeClass } from "../../data/mockLeadsData";

export function CourseCatalogGrid({
  courses,
  canManage,
  onViewSyllabus,
  onCopyZalo,
  onEditCourse,
}) {
  return (
    <section aria-label="Danh mục khóa học lập trình Webapp">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <article
            key={course.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] transition-all duration-150 hover:border-slate-300"
          >
            <div>
              {/* Top Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-num rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                    {course.code}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[11.5px] font-semibold ${getTrackBadgeClass(
                      course.trackInterest
                    )}`}
                  >
                    {course.trackInterest}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 tabular-nums">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  {course.durationLabel}
                </span>
              </div>

              {/* Title & Audience */}
              <h3 className="mt-3 text-base font-bold leading-snug tracking-tight text-slate-900">
                {course.title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                {course.targetAudience}
              </p>

              {/* Tuition Box */}
              <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <div>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Học phí niêm yết
                  </span>
                  <div className="text-lg font-bold text-slate-900 tabular-nums">
                    {formatVnd(course.tuition)}
                  </div>
                </div>
                <span className="rounded-md border border-green-200 bg-green-50 px-2 py-0.5 text-[11px] font-semibold text-green-700">
                  {course.installmentSummary}
                </span>
              </div>

              {/* Tech Stack Tags */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {(course.techTags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11.5px] font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-500 tabular-nums">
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
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-3 text-xs font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] lg:min-h-9"
              >
                <BookOpen className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Xem đề cương chi tiết</span>
              </button>

              <button
                type="button"
                onClick={() => onCopyZalo(course)}
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:min-h-9"
              >
                <Copy className="h-3.5 w-3.5 text-slate-500" strokeWidth={2} aria-hidden="true" />
                <span>Sao chép lộ trình gửi Zalo</span>
              </button>

              {canManage && (
                <button
                  type="button"
                  onClick={() => onEditCourse(course)}
                  aria-label={`Chỉnh sửa khóa học ${course.title}`}
                  className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 focus-visible:outline-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:min-h-9"
                >
                  <Edit3 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Sửa</span>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
