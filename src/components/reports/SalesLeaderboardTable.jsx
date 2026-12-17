import { useMemo, useState } from "react";
import { AlertTriangle, ArrowDown, ArrowUp, ArrowUpDown, CheckCircle2, Trophy } from "lucide-react";
import { formatVnd } from "../../data/mockLeadsData";

function getProgressTone(pct) {
  if (pct >= 95) {
    return {
      barClass: "bg-emerald-500",
      textClass: "text-emerald-700",
    };
  }
  if (pct >= 85) {
    return {
      barClass: "bg-gradient-to-r from-[#2563EB] to-[#06B6D4]",
      textClass: "text-[#2563EB]",
    };
  }
  return {
    barClass: "bg-amber-500",
    textClass: "text-amber-700",
  };
}

function getOverdueBadge(overdueCount, leadSlaHours = 48) {
  if (overdueCount >= 3) {
    return {
      className: "border-pink-200 bg-pink-50 text-[#EC4899]",
      label: `${overdueCount} Lead >${leadSlaHours}h • Cần xử lý`,
      isWarning: true,
    };
  }
  if (overdueCount > 0) {
    return {
      className: "border-amber-200 bg-amber-50 text-amber-700",
      label: `${overdueCount} Lead >${leadSlaHours}h`,
      isWarning: true,
    };
  }
  return {
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    label: "Không có tồn đọng",
    isWarning: false,
  };
}

export function SalesLeaderboardTable({ rows, leadSlaHours = 48 }) {
  const [sortKey, setSortKey] = useState("kpiPct");
  const [sortDir, setSortDir] = useState("desc");
  const activeCount = rows.filter((rep) => rep.status !== "locked").length;

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const diff = (a[sortKey] ?? 0) - (b[sortKey] ?? 0);
      return sortDir === "asc" ? diff : -diff;
    });
    return copy;
  }, [rows, sortKey, sortDir]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const renderSortIcon = (key) => {
    if (sortKey !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />;
    }
    return sortDir === "desc" ? (
      <ArrowDown className="h-3.5 w-3.5 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
    ) : (
      <ArrowUp className="h-3.5 w-3.5 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
    );
  };

  return (
    <section
      aria-label="Bảng xếp hạng hiệu suất đội ngũ tư vấn viên"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Bảng xếp hạng Hiệu suất Đội ngũ Sales
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-500">
            Đánh giá doanh thu, tỷ lệ đạt KPI, chuyển đổi sau học thử và cảnh báo hồ sơ chậm tương tác
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 tabular-nums">
          <Trophy className="h-3.5 w-3.5 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
          <span>{activeCount} tư vấn viên đang hoạt động</span>
        </span>
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
              <th scope="col" className="rounded-tl-lg px-3.5 py-3">
                Tư vấn viên
              </th>
              <th scope="col" className="px-3.5 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("revenue")}
                  className="inline-flex cursor-pointer items-center gap-1 font-semibold text-slate-700 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  <span>Thực thu / KPI</span>
                  {renderSortIcon("revenue")}
                </button>
              </th>
              <th scope="col" className="min-w-[170px] px-3.5 py-3">
                <button
                  type="button"
                  onClick={() => handleSort("kpiPct")}
                  className="inline-flex cursor-pointer items-center gap-1 font-semibold text-slate-700 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  <span>% Đạt KPI</span>
                  {renderSortIcon("kpiPct")}
                </button>
              </th>
              <th scope="col" className="px-3.5 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("enrolledCount")}
                  className="inline-flex cursor-pointer items-center gap-1 font-semibold text-slate-700 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  <span>Số đơn chốt</span>
                  {renderSortIcon("enrolledCount")}
                </button>
              </th>
              <th scope="col" className="px-3.5 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("trialToEnrollPct")}
                  className="inline-flex cursor-pointer items-center gap-1 font-semibold text-slate-700 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  <span>Học thử → Nhập học</span>
                  {renderSortIcon("trialToEnrollPct")}
                </button>
              </th>
              <th scope="col" className="rounded-tr-lg px-3.5 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("overdueCount")}
                  className="inline-flex cursor-pointer items-center gap-1 font-semibold text-slate-700 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  <span>Cảnh báo tồn đọng</span>
                  {renderSortIcon("overdueCount")}
                </button>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
            {sortedRows.map((rep, index) => {
              const tone = getProgressTone(rep.kpiPct);
              const overdueBadge = getOverdueBadge(rep.overdueCount, leadSlaHours);
              const isLocked = rep.status === "locked";

              return (
                <tr key={rep.id} className="transition-colors hover:bg-slate-50/80">
                  <td className="px-3.5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                          index === 0
                            ? "bg-blue-50 text-[#2563EB] ring-1 ring-blue-200"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        #{index + 1}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${
                          isLocked
                            ? "bg-slate-400"
                            : "bg-gradient-to-br from-[#2563EB] to-[#06B6D4]"
                        }`}
                      >
                        {rep.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-slate-900">{rep.name}</span>
                          {isLocked && (
                            <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                              Đã khóa
                            </span>
                          )}
                        </div>
                        <div className="truncate text-xs text-slate-500">{rep.roleTitle}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-3.5 py-3.5 text-right tabular-nums">
                    <div className="font-semibold text-slate-900">{formatVnd(rep.revenue)}</div>
                    <div className="text-xs text-slate-500">/ {formatVnd(rep.kpiTarget)}</div>
                  </td>

                  <td className="px-3.5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"
                        role="progressbar"
                        aria-valuenow={Math.min(100, Math.round(rep.kpiPct))}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Tiến độ KPI của ${rep.name}`}
                      >
                        <div
                          className={`h-full rounded-full ${tone.barClass}`}
                          style={{ width: `${Math.min(100, rep.kpiPct)}%` }}
                        />
                      </div>
                      <span className={`w-12 text-right text-xs font-bold tabular-nums ${tone.textClass}`}>
                        {rep.kpiPct}%
                      </span>
                    </div>
                  </td>

                  <td className="px-3.5 py-3.5 text-right tabular-nums">
                    <div className="font-semibold text-slate-900">{rep.enrolledCount} đơn</div>
                    <div className="text-xs text-slate-500">TB {formatVnd(rep.avgDealValue)}</div>
                  </td>

                  <td className="px-3.5 py-3.5 text-right tabular-nums">
                    <div className="font-semibold text-slate-900">{rep.trialToEnrollPct}%</div>
                    <div className="text-xs text-slate-500">
                      {rep.enrolledCount}/{rep.trialsAttended} học thử
                    </div>
                  </td>

                  <td className="px-3.5 py-3.5 text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tabular-nums ${overdueBadge.className}`}
                    >
                      {overdueBadge.isWarning ? (
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      )}
                      <span>{overdueBadge.label}</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {sortedRows.map((rep, index) => {
          const tone = getProgressTone(rep.kpiPct);
          const overdueBadge = getOverdueBadge(rep.overdueCount, leadSlaHours);
          const isLocked = rep.status === "locked";

          return (
            <article
              key={rep.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-[#2563EB] tabular-nums">
                    #{index + 1}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-semibold text-slate-900">{rep.name}</span>
                      {isLocked && (
                        <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          Đã khóa
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500">{rep.roleTitle}</div>
                  </div>
                </div>
                <span className={`text-sm font-bold tabular-nums ${tone.textClass}`}>
                  {rep.kpiPct}% KPI
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                  <span className="text-slate-500">Thực thu</span>
                  <div className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                    {formatVnd(rep.revenue)}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                  <span className="text-slate-500">Chốt / Thử → Nhập học</span>
                  <div className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                    {rep.enrolledCount} đơn ({rep.trialToEnrollPct}%)
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium tabular-nums ${overdueBadge.className}`}
                >
                  {overdueBadge.label}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
