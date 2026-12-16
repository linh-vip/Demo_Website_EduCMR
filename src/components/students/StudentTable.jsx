import {
  BellRing,
  Eye,
  Phone,
  RotateCcw,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { formatVnd, getTrackBadgeClass } from "../../data/mockLeadsData";
import { TUITION_BADGE_CLASSES } from "../../data/mockStudentsData";

export function StudentTable({
  students,
  canViewFinance,
  showSalesColumn,
  onOpenDetail,
  onRemindTuition,
  onOpenUpsell,
  onResetFilters,
}) {
  if (students.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <Search className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-900">
          Không tìm thấy học viên chính thức phù hợp
        </p>
        <p className="mb-1.5 text-[12.5px] text-slate-500">
          Thử thay đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97]"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Đặt lại bộ lọc</span>
        </button>
      </section>
    );
  }

  return (
    <section
      aria-label="Danh sách học viên chính thức"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3.5 sm:px-5">
        <div>
          <h2 className="text-[15px] font-bold tracking-tight text-slate-900">
            Danh sách Học viên chính thức
          </h2>
          <p className="mt-0.5 text-[12.5px] text-slate-500 tabular-nums">
            Đang hiển thị {students.length} học viên &bull; Bấm vào từng học viên để mở Hồ sơ 360°
          </p>
        </div>
      </div>

      <div className="w-full md:overflow-x-auto">
        <table className="block w-full text-left md:table md:border-collapse">
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
              >
                Mã HV &amp; Học viên
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
              >
                Lớp &amp; Khóa Webapp
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
              >
                Tiến độ học phần
              </th>
              {canViewFinance && (
                <th
                  scope="col"
                  className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
                >
                  Học phí &amp; Upsell
                </th>
              )}
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-right text-xs font-semibold text-slate-500"
              >
                Thao tác
              </th>
            </tr>
          </thead>

          <tbody className="flex flex-col gap-3 p-3 md:table-row-group md:p-0">
            {students.map((student) => {
              const remaining = Math.max(
                0,
                (student.totalTuition || 0) - (student.paidAmount || 0)
              );
              const tuitionBadgeClass =
                TUITION_BADGE_CLASSES[student.tuitionStatus] ||
                "border-slate-200 bg-slate-100 text-slate-700";

              return (
                <tr
                  key={student.id}
                  className="flex flex-col gap-2.5 rounded-lg border border-slate-200 bg-white p-3.5 transition-colors duration-150 md:table-row md:rounded-none md:border-0 md:p-0 md:hover:bg-slate-50"
                >
                  {/* Column 1: Code & Name */}
                  <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                      Học viên
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-num rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {student.studentCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenDetail(student.id)}
                          className="cursor-pointer text-left font-bold text-slate-900 transition-colors hover:text-blue-600 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                          {student.fullName}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-mono-num inline-flex items-center gap-1">
                          <Phone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                          {student.phone}
                        </span>
                        {showSalesColumn && (
                          <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                            <User className="h-3 w-3 text-slate-400" strokeWidth={2} aria-hidden="true" />
                            {student.assigneeName}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Column 2: Class & Track */}
                  <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                      Lớp &amp; Khóa học
                    </span>
                    <div className="flex flex-col items-start gap-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono-num inline-flex rounded border border-slate-300 bg-white px-2 py-0.5 text-xs font-bold text-slate-900">
                          {student.classCode}
                        </span>
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-semibold ${getTrackBadgeClass(
                            student.trackInterest
                          )}`}
                        >
                          {student.trackInterest}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500">
                        Mentor: {student.mentorName}
                      </span>
                    </div>
                  </td>

                  {/* Column 3: Module Progress */}
                  <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                      Tiến độ học phần
                    </span>
                    <div className="flex min-w-[170px] flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-800 tabular-nums">
                          {student.progressPercent}% ({student.completedModules}/
                          {student.totalModules} phần)
                        </span>
                        {student.isCapstonePhase && (
                          <span className="rounded border border-cyan-200 bg-cyan-50 px-1.5 py-0.5 text-[10.5px] font-bold text-[#0891B2]">
                            Đồ án
                          </span>
                        )}
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all duration-200"
                          style={{ width: `${student.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Column 4: Tuition & Upsell (Hidden for Mentor) */}
                  {canViewFinance && (
                    <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                      <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                        Học phí &amp; Upsell
                      </span>
                      <div className="flex flex-col items-start gap-1">
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-semibold ${tuitionBadgeClass}`}
                        >
                          {student.tuitionStatus}
                          {remaining > 0 ? ` (${formatVnd(remaining)})` : ""}
                        </span>

                        {student.upsellStatus === "Gợi ý Upsell" && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-pink-200 bg-pink-50 px-2 py-0.5 text-[11px] font-bold text-[#DB2777]">
                            <Sparkles className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                            Gợi ý Upsell
                          </span>
                        )}
                        {student.upsellStatus === "Đã tạo cơ hội" && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                            Đã tạo cơ hội Upsell
                          </span>
                        )}
                      </div>
                    </td>
                  )}

                  {/* Column 5: Quick Actions */}
                  <td className="pt-1 md:table-cell md:whitespace-nowrap md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:text-right md:align-middle">
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {canViewFinance && remaining > 0 && (
                        <button
                          type="button"
                          onClick={() => onRemindTuition(student.id)}
                          className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-2.5 text-xs font-semibold text-orange-700 transition-colors hover:bg-orange-600 hover:text-white focus-visible:outline-2 focus-visible:outline-orange-600 active:scale-[0.97] md:flex-none lg:h-8"
                        >
                          <BellRing className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          <span>Nhắc đợt 2</span>
                        </button>
                      )}

                      {canViewFinance && student.upsellStatus === "Gợi ý Upsell" && (
                        <button
                          type="button"
                          onClick={() => onOpenUpsell(student)}
                          className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-pink-200 bg-pink-50 px-2.5 text-xs font-semibold text-[#DB2777] transition-colors hover:border-[#EC4899] hover:bg-[#EC4899] hover:text-white focus-visible:outline-2 focus-visible:outline-[#EC4899] active:scale-[0.97] md:flex-none lg:h-8"
                        >
                          <Sparkles className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          <span>Tạo Upsell</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenDetail(student.id)}
                        className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600 active:scale-[0.97] md:flex-none lg:h-8"
                      >
                        <Eye className="h-3.5 w-3.5 text-slate-500" strokeWidth={2} aria-hidden="true" />
                        <span>Hồ sơ 360°</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
