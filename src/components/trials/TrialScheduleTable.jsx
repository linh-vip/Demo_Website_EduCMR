import {
  Award,
  CalendarClock,
  Check,
  ClipboardCheck,
  Copy,
  Eye,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  User,
  Video,
} from "lucide-react";
import { formatDueDateLabel } from "../../data/mockTasksData";
import { getTrackBadgeClass } from "../../data/mockLeadsData";
import { ATTENDANCE_BADGE_CLASSES } from "../../data/mockTrialsData";

export function TrialScheduleTable({
  trials,
  canGrade,
  showSalesColumn,
  onConfirmAttendance,
  onRescheduleTrial,
  onOpenAssessment,
  onCopyMeetLink,
  onResetFilters,
}) {
  if (trials.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <Search className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-900">
          Không tìm thấy lịch Học thử / Test phù hợp
        </p>
        <p className="mb-1.5 text-[12.5px] text-slate-500">
          Thử thay đổi bộ lọc tìm kiếm hoặc tạo mới lịch học thử cho học viên.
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
      aria-label="Danh sách Lớp học thử trải nghiệm và Test đầu vào"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)]"
    >
      <div className="w-full md:overflow-x-auto">
        <table className="block w-full text-left md:table md:border-collapse">
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
              >
                Thời gian &amp; Hình thức
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
              >
                Học viên
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
              >
                Nội dung buổi học &amp; Mentor
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
              >
                Trạng thái &amp; Kết quả
              </th>
              <th
                scope="col"
                className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-right text-xs font-semibold text-slate-500"
              >
                Thao tác
              </th>
            </tr>
          </thead>

          <tbody className="flex flex-col gap-3 p-3 md:table-row-group md:p-0">
            {trials.map((trial) => {
              const isOnline = trial.format === "Online Meet";
              const statusClasses =
                ATTENDANCE_BADGE_CLASSES[trial.attendanceStatus] ||
                "border-slate-200 bg-slate-100 text-slate-700";
              const isGraded = Boolean(trial.assessment?.graded);

              return (
                <tr
                  key={trial.id}
                  className="flex flex-col gap-2.5 rounded-lg border border-slate-200 bg-white p-3.5 transition-colors duration-150 md:table-row md:rounded-none md:border-0 md:p-0 md:hover:bg-slate-50"
                >
                  {/* Column 1: Time & Format */}
                  <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                      Thời gian &amp; Hình thức
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-num text-[13.5px] font-bold text-slate-900">
                          {trial.time}
                        </span>
                        <span className="text-xs font-medium text-slate-600 tabular-nums">
                          {formatDueDateLabel(trial.date)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                            isOnline
                              ? "border-blue-200 bg-blue-50 text-blue-700"
                              : "border-slate-200 bg-slate-100 text-slate-700"
                          }`}
                        >
                          {isOnline ? (
                            <Video className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                          ) : (
                            <MapPin className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                          )}
                          {trial.format}
                        </span>

                        {isOnline && trial.meetingLink && (
                          <button
                            type="button"
                            onClick={() => onCopyMeetLink(trial)}
                            title={trial.meetingLink}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600 active:scale-[0.97]"
                          >
                            <Copy className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                            <span>Copy Meet</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Column 2: Student */}
                  <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                      Học viên
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-slate-900">{trial.studentName}</span>
                      <span className="font-mono-num inline-flex items-center gap-1 text-xs text-slate-500">
                        <Phone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        {trial.phone}
                      </span>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1">
                        <span
                          className={`inline-flex rounded border px-1.5 py-0.5 text-[11px] font-semibold ${getTrackBadgeClass(
                            trial.trackInterest
                          )}`}
                        >
                          {trial.trackInterest}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          &bull; {trial.background}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Column 3: Session & Mentor */}
                  <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                      Buổi học &amp; Mentor
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-slate-900">{trial.sessionTitle}</span>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span>
                          Mentor:{" "}
                          <strong className="font-semibold text-slate-700">
                            {trial.mentorName}
                          </strong>
                        </span>
                        {showSalesColumn && (
                          <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700">
                            <User className="h-3 w-3 text-slate-400" strokeWidth={2} aria-hidden="true" />
                            Sales {trial.assigneeName}
                          </span>
                        )}
                      </div>
                      {!isOnline && trial.meetingLink && (
                        <span className="text-[11.5px] text-slate-500">{trial.meetingLink}</span>
                      )}
                    </div>
                  </td>

                  {/* Column 4: Status & Assessment */}
                  <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                    <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                      Trạng thái &amp; Kết quả
                    </span>
                    <div className="flex flex-col items-start gap-1.5">
                      <span
                        className={`inline-flex rounded-md border px-2.5 py-0.5 text-xs font-semibold ${statusClasses}`}
                      >
                        {trial.attendanceStatus}
                      </span>

                      {isGraded ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-green-200 bg-green-50 px-2 py-0.5 text-[11.5px] font-semibold text-green-700 tabular-nums">
                          <Award className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          {trial.assessment.logicScore}/10 &bull; {trial.assessment.codingReadiness}
                        </span>
                      ) : (
                        <span className="text-[11.5px] text-slate-400">
                          Chưa có phiếu đánh giá
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Column 5: Quick Actions */}
                  <td className="pt-1 md:table-cell md:whitespace-nowrap md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:text-right md:align-middle">
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {trial.attendanceStatus === "Chờ xác nhận" && (
                        <button
                          type="button"
                          onClick={() => onConfirmAttendance(trial.id, "Đã xác nhận")}
                          className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-[#2563EB] bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97] md:flex-none lg:h-8"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                          <span>Xác nhận</span>
                        </button>
                      )}

                      {trial.attendanceStatus === "Đã xác nhận" && (
                        <>
                          <button
                            type="button"
                            onClick={() => onConfirmAttendance(trial.id, "Đã tham gia")}
                            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-green-600/30 bg-green-50 px-2.5 text-xs font-semibold text-green-700 transition-colors hover:border-green-600 hover:bg-green-600 hover:text-white focus-visible:outline-2 focus-visible:outline-green-600 active:scale-[0.97] md:flex-none lg:h-8"
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                            <span>Đã tham gia</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onConfirmAttendance(trial.id, "Vắng mặt")}
                            className="inline-flex min-h-9 flex-1 items-center justify-center rounded-lg border border-red-200 bg-red-50 px-2.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-600 hover:text-white focus-visible:outline-2 focus-visible:outline-red-600 active:scale-[0.97] md:flex-none lg:h-8"
                          >
                            Vắng mặt
                          </button>
                        </>
                      )}

                      {trial.attendanceStatus !== "Đã tham gia" && (
                        <button
                          type="button"
                          onClick={() => onRescheduleTrial(trial)}
                          className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600 active:scale-[0.97] md:flex-none lg:h-8"
                        >
                          <CalendarClock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          <span>Dời lịch</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenAssessment(trial)}
                        className={`inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 active:scale-[0.97] md:flex-none lg:h-8 ${
                          canGrade
                            ? "border-[#2563EB]/25 bg-blue-50 text-[#2563EB] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                            : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                        }`}
                      >
                        {canGrade ? (
                          <ClipboardCheck className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        ) : (
                          <Eye className="h-3.5 w-3.5 text-slate-500" strokeWidth={2} aria-hidden="true" />
                        )}
                        <span>{canGrade ? (isGraded ? "Sửa điểm" : "Chấm điểm") : "Xem phiếu"}</span>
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
