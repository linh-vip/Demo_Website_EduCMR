import { useEffect, useRef, useState } from "react";
import { BookmarkPlus, Calendar, Edit3, MapPin, User, X } from "lucide-react";
import { getTrackBadgeClass } from "../../data/mockLeadsData";

export function ClassScheduleTable({
  classes,
  leads,
  canReserveSeat,
  canManage,
  onReserveSeat,
  onEditClass,
}) {
  const [reserveTargetClass, setReserveTargetClass] = useState(null);
  const [selectedLeadId, setSelectedLeadId] = useState("");
  const [reserveNote, setReserveNote] = useState("");
  const selectRef = useRef(null);

  const openLeads = leads.filter(
    (l) => l.status !== "Chốt nhập học" && l.status !== "Tạm dừng"
  );

  useEffect(() => {
    if (!reserveTargetClass) {
      return undefined;
    }
    setSelectedLeadId(openLeads[0]?.id || leads[0]?.id || "");
    setReserveNote("");

    const frame = window.requestAnimationFrame(() => {
      selectRef.current?.focus();
    });
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setReserveTargetClass(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [reserveTargetClass]);

  const handleReserveSubmit = (event) => {
    event.preventDefault();
    if (!reserveTargetClass || !selectedLeadId) {
      return;
    }
    onReserveSeat(reserveTargetClass.id, {
      leadId: selectedLeadId,
      note: reserveNote,
    });
    setReserveTargetClass(null);
  };

  return (
    <>
      <section
        aria-label="Lịch khai giảng và sĩ số lớp học"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 p-5">
          <div>
            <h2 className="text-base font-semibold text-slate-800">
              Lịch Khai giảng &amp; Sĩ số Lớp thực tế
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              Sĩ số lớp được cập nhật tự động khi xác nhận nhập học hoặc giữ chỗ cho học viên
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
                  Mã lớp &amp; Khóa học
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                >
                  Khai giảng &amp; Lịch học
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                >
                  Hình thức &amp; Mentor
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                >
                  Sĩ số chỗ ngồi
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-right text-xs font-medium text-slate-500"
                >
                  Thao tác
                </th>
              </tr>
            </thead>

            <tbody className="flex flex-col gap-3 p-4 md:table-row-group md:p-0">
              {classes.map((cls) => {
                const maxSeats = Math.max(1, cls.maxSeats);
                const occupancyPct = Math.min(
                  100,
                  Math.round((cls.enrolledSeats / maxSeats) * 100)
                );
                const isFull = cls.enrolledSeats >= cls.maxSeats;
                const isNearlyFull = !isFull && occupancyPct >= 80;
                const remainingSeats = Math.max(0, cls.maxSeats - cls.enrolledSeats);

                return (
                  <tr
                    key={cls.id}
                    className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 md:table-row md:rounded-none md:border-0 md:p-0 md:hover:bg-slate-50"
                  >
                    {/* Class code & course */}
                    <td className="flex flex-col gap-1 text-sm text-slate-600 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                      <span className="text-xs font-medium text-slate-500 md:hidden">
                        Lớp &amp; Khóa học
                      </span>
                      <div className="flex flex-col items-start gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-900 tabular-nums">
                            {cls.classCode}
                          </span>
                          <span
                            className={`rounded-md border px-2 py-0.5 text-xs font-medium ${getTrackBadgeClass(
                              cls.trackInterest
                            )}`}
                          >
                            {cls.trackInterest}
                          </span>
                        </div>
                        <span className="font-semibold text-slate-900">{cls.courseTitle}</span>
                      </div>
                    </td>

                    {/* Start date & Schedule */}
                    <td className="flex flex-col gap-1 text-sm text-slate-600 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                      <span className="text-xs font-medium text-slate-500 md:hidden">
                        Khai giảng &amp; Lịch học
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 tabular-nums">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                          KG: {cls.startDate}
                        </span>
                        <span className="text-xs font-medium text-slate-600">{cls.schedule}</span>
                      </div>
                    </td>

                    {/* Format & Mentor */}
                    <td className="flex flex-col gap-1 text-sm text-slate-600 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                      <span className="text-xs font-medium text-slate-500 md:hidden">
                        Hình thức &amp; Mentor
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                          {cls.format}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                          <User className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                          Mentor: <strong className="text-slate-700">{cls.mentorName}</strong>
                        </span>
                      </div>
                    </td>

                    {/* Seat Progress */}
                    <td className="flex flex-col gap-1 text-sm text-slate-600 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                      <span className="text-xs font-medium text-slate-500 md:hidden">
                        Sĩ số chỗ ngồi
                      </span>
                      <div className="flex min-w-[180px] flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-slate-900 tabular-nums">
                            {cls.enrolledSeats}/{cls.maxSeats} học viên
                          </span>
                          {isFull ? (
                            <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-xs font-medium text-red-700">
                              Đã đầy
                            </span>
                          ) : isNearlyFull ? (
                            <span className="rounded-md border border-pink-200 bg-pink-50 px-1.5 py-0.5 text-xs font-medium text-[#EC4899] tabular-nums">
                              Sắp đầy (còn {remainingSeats})
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-[#0891B2] tabular-nums">
                              Còn {remainingSeats} chỗ
                            </span>
                          )}
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all duration-200 ${
                              isFull
                                ? "bg-red-600"
                                : isNearlyFull
                                  ? "bg-[#EC4899]"
                                  : "bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                            }`}
                            style={{ width: `${occupancyPct}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="pt-1 md:table-cell md:whitespace-nowrap md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:text-right md:align-middle">
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        {canReserveSeat && (
                          <button
                            type="button"
                            disabled={isFull || leads.length === 0}
                            onClick={() => setReserveTargetClass(cls)}
                            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#2563EB]/25 bg-blue-50 px-3 text-xs font-medium text-[#2563EB] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 md:flex-none"
                          >
                            <BookmarkPlus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>{isFull ? "Hết chỗ" : "Giữ chỗ cho Lead"}</span>
                          </button>
                        )}

                        {canManage && (
                          <button
                            type="button"
                            onClick={() => onEditClass(cls)}
                            className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] md:flex-none"
                          >
                            <Edit3 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Chỉnh sửa</span>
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
      </section>

      {/* Reserve Seat Modal */}
      {reserveTargetClass && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-seat-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setReserveTargetClass(null);
            }
          }}
          className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
        >
          <div className="animate-modal-in max-h-[92vh] w-full max-w-[460px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
              <div>
                <h2 id="reserve-seat-title" className="text-base font-semibold text-slate-800">
                  Giữ chỗ lớp {reserveTargetClass.classCode} cho Lead
                </h2>
                <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
                  {reserveTargetClass.courseTitle} &bull; Còn{" "}
                  {Math.max(
                    0,
                    reserveTargetClass.maxSeats - reserveTargetClass.enrolledSeats
                  )}{" "}
                  chỗ trống
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReserveTargetClass(null)}
                aria-label="Đóng hộp thoại"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={2} />
              </button>
            </div>

            <form onSubmit={handleReserveSubmit} className="flex flex-col gap-4 p-6">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reserve-lead-select" className="text-xs font-medium text-slate-700">
                  Chọn Lead giữ chỗ
                </label>
                <select
                  ref={selectRef}
                  id="reserve-lead-select"
                  value={selectedLeadId}
                  onChange={(e) => setSelectedLeadId(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                >
                  {(openLeads.length > 0 ? openLeads : leads).map((lead) => (
                    <option key={lead.id} value={lead.id}>
                      {lead.fullName} ({lead.phone}) — {lead.status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reserve-note" className="text-xs font-medium text-slate-700">
                  Ghi chú giữ chỗ (tuỳ chọn)
                </label>
                <textarea
                  id="reserve-note"
                  rows={2}
                  value={reserveNote}
                  onChange={(e) => setReserveNote(e.target.value)}
                  placeholder="Ví dụ: Học viên hẹn đóng học phí trước ngày 20/12 để giữ ưu đãi..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => setReserveTargetClass(null)}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
                >
                  <BookmarkPlus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Xác nhận giữ 1 chỗ</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
