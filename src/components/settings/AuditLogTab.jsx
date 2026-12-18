import { useEffect, useMemo, useState } from "react";
import {
  Download,
  Eye,
  FileText,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { normalizeVietnameseText, useRole } from "../../context/RoleContext";
import {
  AUDIT_MODULE_OPTIONS,
  AUDIT_SEVERITY_META,
  exportAuditLogsCsv,
} from "../../data/mockAdminData";

function AuditDetailModal({ log, onClose }) {
  useEffect(() => {
    if (!log) {
      return undefined;
    }
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [log, onClose]);

  if (!log) {
    return null;
  }

  const severityMeta = AUDIT_SEVERITY_META[log.severity] || AUDIT_SEVERITY_META.info;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in w-full max-w-[520px] rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]"
            >
              <FileText className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <h3 id="audit-detail-modal-title" className="text-base font-semibold text-slate-900">
                Chi tiết sự kiện hệ thống
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
                {log.timestamp} • {log.module}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <div className="flex flex-col gap-3.5 p-6">
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
            <div>
              <span className="text-slate-500">Người thực hiện</span>
              <p className="mt-0.5 font-semibold text-slate-900">{log.actorName}</p>
            </div>
            <div>
              <span className="text-slate-500">Vai trò</span>
              <p className="mt-0.5 font-semibold text-slate-900">{log.actorRole}</p>
            </div>
            <div>
              <span className="text-slate-500">Phân hệ</span>
              <p className="mt-0.5 font-semibold text-slate-900">{log.module}</p>
            </div>
            <div>
              <span className="text-slate-500">Mức độ</span>
              <div className="mt-0.5">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${severityMeta.badgeClass}`}
                >
                  {severityMeta.label}
                </span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-medium text-slate-500">Hành động &amp; Đối tượng</span>
            <p className="mt-1 text-sm font-semibold text-slate-900">{log.action}</p>
            <p className="mt-0.5 text-xs font-medium text-[#2563EB]">{log.target}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <span className="text-xs font-medium text-slate-500">Chi tiết thay đổi</span>
            <p className="mt-1 text-sm leading-relaxed text-slate-800">{log.detail}</p>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AuditLogTab() {
  const { auditLogs, showToast } = useRole();
  const [searchText, setSearchText] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [selectedLog, setSelectedLog] = useState(null);

  const filteredLogs = useMemo(() => {
    const query = normalizeVietnameseText(searchText.trim());
    return auditLogs.filter((log) => {
      if (moduleFilter !== "all" && log.module !== moduleFilter) {
        return false;
      }
      if (severityFilter !== "all" && log.severity !== severityFilter) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = normalizeVietnameseText(
        `${log.actorName} ${log.actorRole} ${log.module} ${log.action} ${log.target} ${log.detail}`
      );
      return haystack.includes(query);
    });
  }, [auditLogs, searchText, moduleFilter, severityFilter]);

  const hasFilters =
    searchText.trim() !== "" || moduleFilter !== "all" || severityFilter !== "all";

  const handleResetFilters = () => {
    setSearchText("");
    setModuleFilter("all");
    setSeverityFilter("all");
  };

  const handleExportCsv = () => {
    exportAuditLogsCsv(filteredLogs);
    showToast(
      "Đã xuất nhật ký hệ thống CSV",
      `Đã tải xuống ${filteredLogs.length} bản ghi nhật ký phù hợp.`,
      "success"
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Filter & Export Bar */}
      <section
        aria-label="Tìm kiếm và lọc nhật ký hệ thống"
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
            <div className="relative sm:col-span-2 lg:col-span-5">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <label htmlFor="audit-log-search" className="sr-only">
                Tìm kiếm nội dung hoặc người thao tác
              </label>
              <input
                id="audit-log-search"
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Tìm nội dung thay đổi, người thực hiện, đối tượng..."
                autoComplete="off"
                className="h-10 w-full rounded-lg border border-slate-300 bg-white pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
            </div>

            <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20 lg:col-span-4">
              <label
                htmlFor="audit-module-filter"
                className="whitespace-nowrap text-xs font-medium text-slate-500"
              >
                Phân hệ
              </label>
              <select
                id="audit-module-filter"
                value={moduleFilter}
                onChange={(e) => setModuleFilter(e.target.value)}
                className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
              >
                <option value="all">Tất cả phân hệ</option>
                {AUDIT_MODULE_OPTIONS.map((mod) => (
                  <option key={mod} value={mod}>
                    {mod}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20 lg:col-span-3">
              <label
                htmlFor="audit-severity-filter"
                className="whitespace-nowrap text-xs font-medium text-slate-500"
              >
                Mức độ
              </label>
              <select
                id="audit-severity-filter"
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
              >
                <option value="all">Tất cả mức độ</option>
                <option value="info">Thông tin</option>
                <option value="important">Quan trọng</option>
                <option value="warning">Cảnh báo</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Đặt lại</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredLogs.length === 0}
              className="inline-flex h-10 enabled:cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Xuất nhật ký CSV</span>
            </button>
          </div>
        </div>
      </section>

      {/* Audit Log Table */}
      {filteredLogs.length === 0 ? (
        <section className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
          <Search className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-base font-semibold text-slate-800">
            Không có bản ghi nhật ký phù hợp
          </p>
          <p className="mb-1.5 text-sm text-slate-600">
            Thử thay đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc phân hệ, mức độ.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Đặt lại bộ lọc</span>
          </button>
        </section>
      ) : (
        <section
          aria-label="Bảng nhật ký thao tác hệ thống"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4">
            <div>
              <h3 className="text-base font-semibold text-slate-800">
                Nhật ký thao tác hệ thống
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
                Đang hiển thị {filteredLogs.length} / {auditLogs.length} sự kiện (mới nhất lên đầu)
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
                    Thời gian
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    Người thực hiện &amp; Vai trò
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    Phân hệ
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    Hành động
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    Chi tiết thay đổi
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-right text-xs font-medium text-slate-500"
                  >
                    Mức độ
                  </th>
                </tr>
              </thead>

              <tbody className="flex flex-col gap-3 p-4 md:table-row-group md:p-0">
                {filteredLogs.map((log) => {
                  const severityMeta =
                    AUDIT_SEVERITY_META[log.severity] || AUDIT_SEVERITY_META.info;
                  return (
                    <tr
                      key={log.id}
                      className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 md:table-row md:rounded-none md:border-0 md:p-0 md:hover:bg-slate-50"
                    >
                      <td className="flex items-center justify-between gap-2 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-top">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Thời gian
                        </span>
                        <span className="whitespace-nowrap text-xs font-semibold text-slate-700 tabular-nums">
                          {log.timestamp}
                        </span>
                      </td>

                      <td className="flex items-center justify-between gap-2 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-top">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Người thực hiện
                        </span>
                        <div className="text-right md:text-left">
                          <div className="text-sm font-semibold text-slate-900">
                            {log.actorName}
                          </div>
                          <div className="text-xs font-medium text-slate-500">
                            {log.actorRole}
                          </div>
                        </div>
                      </td>

                      <td className="flex items-center justify-between gap-2 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-top">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Phân hệ
                        </span>
                        <span className="inline-flex items-center whitespace-nowrap rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                          {log.module}
                        </span>
                      </td>

                      <td className="flex flex-col gap-0.5 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-top">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Hành động
                        </span>
                        <div className="text-sm font-medium text-slate-900">{log.action}</div>
                        <div className="text-xs font-medium text-[#2563EB]">{log.target}</div>
                      </td>

                      <td className="flex flex-col gap-1 md:table-cell md:max-w-[340px] md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-top">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Chi tiết thay đổi
                        </span>
                        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                          {log.detail}
                        </p>
                      </td>

                      <td className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 md:table-cell md:border-t-0 md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:text-right md:align-top">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Mức độ
                        </span>
                        <div className="inline-flex items-center gap-2">
                          <span
                            className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${severityMeta.badgeClass}`}
                          >
                            {severityMeta.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedLog(log)}
                            aria-label={`Xem chi tiết sự kiện ${log.action}`}
                            title="Xem chi tiết"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
                          >
                            <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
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
      )}

      <AuditDetailModal log={selectedLog} onClose={() => setSelectedLog(null)} />
    </div>
  );
}
