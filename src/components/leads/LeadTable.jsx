import {
  ArrowLeftRight,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  FileText,
  Phone,
  RotateCcw,
  Search,
  Trash2,
  User,
} from "lucide-react";
import { getTrackBadgeClass, LEAD_STATUS_BADGE_CLASSES } from "../../data/mockLeadsData";

export function LeadTable({
  leads,
  totalFilteredCount,
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  showAssigneeColumn,
  canDeleteLead = false,
  onOpenDetail,
  onOpenBookTrial,
  onOpenAssignLead,
  onRequestDeleteLead,
  onResetFilters,
}) {
  const startIdx = totalFilteredCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endIdx = Math.min(currentPage * pageSize, totalFilteredCount);

  if (totalFilteredCount === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
        <Search className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-base font-semibold text-slate-800">
          Không tìm thấy học viên tiềm năng phù hợp
        </p>
        <p className="mb-1.5 text-sm text-slate-600">
          Thử thay đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc tìm kiếm.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Đặt lại bộ lọc</span>
        </button>
      </section>
    );
  }

  return (
    <section
      aria-label="Danh sách học viên tiềm năng"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 p-5">
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Danh sách Học viên tiềm năng
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
            Hiển thị {startIdx}–{endIdx} trên tổng {totalFilteredCount} hồ sơ phù hợp
          </p>
        </div>
      </div>

      <div className="w-full md:overflow-x-auto">
        <table className="block w-full text-left md:table md:border-collapse">
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
              >
                Học viên &amp; Nguồn
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
              >
                Nền tảng &amp; Mảng Webapp
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
              >
                Trạng thái tư vấn
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
              >
                {showAssigneeColumn ? "Phụ trách & Tương tác" : "Tương tác gần nhất"}
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-right text-xs font-medium text-slate-500"
              >
                Thao tác nhanh
              </th>
            </tr>
          </thead>

          <tbody className="flex flex-col gap-3 p-4 md:table-row-group md:p-0">
            {leads.map((lead) => {
              const statusClasses =
                LEAD_STATUS_BADGE_CLASSES[lead.status] ||
                "border-slate-200 bg-slate-100 text-slate-700";

              return (
                <tr
                  key={lead.id}
                  className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 md:table-row md:rounded-none md:border-0 md:p-0 md:hover:bg-slate-50"
                >
                  <td className="flex flex-col gap-1 text-sm text-slate-600 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-xs font-medium text-slate-500 md:hidden">
                      Học viên
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenDetail(lead.id)}
                          className="cursor-pointer text-left font-semibold text-slate-900 transition-colors hover:text-[#2563EB] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                        >
                          {lead.fullName}
                        </button>
                        {lead.urgent && lead.status === "Mới - Chưa gọi" && (
                          <span className="inline-flex items-center rounded-md border border-pink-200 bg-pink-50 px-2 py-0.5 text-xs font-medium text-[#EC4899]">
                            Chưa gọi lần 1
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-medium text-slate-500">
                        <span className="font-mono inline-flex items-center gap-1 tabular-nums">
                          <Phone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                          {lead.phone}
                        </span>
                        <span>&bull;</span>
                        <span>{lead.source}</span>
                      </div>
                    </div>
                  </td>

                  <td className="flex flex-col gap-1 text-sm text-slate-600 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-xs font-medium text-slate-500 md:hidden">
                      Nền tảng &amp; Mảng Webapp
                    </span>
                    <div className="flex flex-col items-start gap-1">
                      <span
                        className={`inline-flex rounded-md border px-2.5 py-0.5 text-xs font-medium ${getTrackBadgeClass(
                          lead.trackInterest
                        )}`}
                      >
                        {lead.trackInterest}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {lead.background}
                      </span>
                    </div>
                  </td>

                  <td className="flex flex-col gap-1 text-sm text-slate-600 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-xs font-medium text-slate-500 md:hidden">
                      Trạng thái tư vấn
                    </span>
                    <span
                      className={`inline-flex self-start rounded-md border px-2.5 py-0.5 text-xs font-medium ${statusClasses}`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  <td className="flex flex-col gap-1 text-sm text-slate-600 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-xs font-medium text-slate-500 md:hidden">
                      Tương tác &amp; Phụ trách
                    </span>
                    <div className="flex flex-col gap-1">
                      {showAssigneeColumn && (
                        <span className="inline-flex w-fit items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700">
                          <User className="h-3 w-3 text-slate-400" strokeWidth={2} aria-hidden="true" />
                          {lead.assigneeName}
                        </span>
                      )}
                      <span className="text-xs font-medium text-slate-600 tabular-nums">
                        {lead.lastContactAt}
                      </span>
                      <span className="text-xs font-medium text-slate-400 tabular-nums">
                        {lead.callLogs?.length || 0} nhật ký tương tác
                      </span>
                    </div>
                  </td>

                  <td className="pt-1 md:table-cell md:whitespace-nowrap md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:text-right md:align-middle">
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(lead.id)}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] md:flex-none"
                      >
                        <FileText className="h-3.5 w-3.5 text-slate-500" strokeWidth={2} aria-hidden="true" />
                        <span>Hồ sơ &amp; Nhật ký</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenBookTrial(lead)}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#2563EB]/25 bg-blue-50 px-3 text-xs font-medium text-[#2563EB] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] md:flex-none"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        <span>Đặt học thử</span>
                      </button>

                      {showAssigneeColumn && (
                        <button
                          type="button"
                          onClick={() => onOpenAssignLead(lead)}
                          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] md:flex-none"
                        >
                          <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          <span>Chia Lead</span>
                        </button>
                      )}

                      {canDeleteLead && onRequestDeleteLead && (
                        <button
                          type="button"
                          onClick={() => onRequestDeleteLead(lead)}
                          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-pink-200 bg-pink-50/70 px-3 text-xs font-medium text-[#EC4899] transition-colors hover:border-[#EC4899] hover:bg-[#EC4899] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] active:scale-[0.97] md:flex-none"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          <span>Xóa hồ sơ</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-5 py-3">
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Trang {currentPage} / {totalPages}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              aria-label="Trang trước"
              className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
              <span>Trước</span>
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => {
              const isCurrent = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => onPageChange(pageNum)}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97] ${
                    isCurrent
                      ? "border-transparent bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-sm"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              aria-label="Trang sau"
              className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45"
            >
              <span>Sau</span>
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
