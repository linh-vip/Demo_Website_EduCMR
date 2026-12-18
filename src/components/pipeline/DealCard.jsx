import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  GripVertical,
  User,
} from "lucide-react";
import { useRole } from "../../context/RoleContext";
import { formatVnd, getTrackBadgeClass, STATUS_TO_STAGE } from "../../data/mockLeadsData";

export function DealCard({
  lead,
  isDragging,
  showAssigneeBadge,
  canApproveScholarship,
  onDragStart,
  onDragEnd,
  onAdvanceStage,
  onApproveScholarship,
  onInspectLead,
}) {
  const { systemConfig } = useRole();
  const leadSlaHours = Number(systemConfig?.leadSlaHours ?? 48);
  const currentStage = lead.stage || STATUS_TO_STAGE[lead.status] || "new";
  const isStale =
    lead.hoursSinceLastContact >= leadSlaHours &&
    currentStage !== "enrolled" &&
    currentStage !== "lost";

  const hasScholarship = lead.scholarshipPercent > 0;
  const isApproved = lead.scholarshipStatus === "approved";
  const isPendingApproval = lead.scholarshipStatus === "pending";
  const canAdvance = currentStage !== "enrolled" && currentStage !== "lost";

  return (
    <article
      draggable={true}
      onDragStart={(e) => onDragStart(e, lead.id)}
      onDragEnd={onDragEnd}
      className={`group cursor-grab overflow-hidden rounded-xl border bg-white p-3.5 shadow-sm transition-all duration-150 hover:border-slate-300 hover:shadow-md active:cursor-grabbing ${
        isDragging
          ? "scale-[0.98] border-[#06B6D4] opacity-50 shadow-lg"
          : "border-slate-200"
      }`}
    >
      {/* Top Row: Name + Drag handle + Inspect button */}
      <div className="flex items-start justify-between gap-1.5">
        <div className="flex min-w-0 flex-1 items-start gap-1.5">
          <GripVertical
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-slate-500"
            strokeWidth={2}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => onInspectLead(lead.id)}
              className="block w-full cursor-pointer truncate text-left text-sm font-semibold text-slate-900 transition-colors hover:text-[#2563EB] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
            >
              {lead.fullName}
            </button>
            <div className="font-mono text-xs font-medium text-slate-500 tabular-nums">
              {lead.phone}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onInspectLead(lead.id)}
          aria-label={`Xem chi tiết hồ sơ ${lead.fullName}`}
          title="Xem hồ sơ & Nhật ký tư vấn"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
        >
          <Eye className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>

      {/* Expected Tuition */}
      <div className="mt-2.5 flex flex-col gap-0.5 rounded-lg border border-slate-100 bg-slate-50/80 px-2.5 py-1.5">
        <span className="text-[11px] font-medium text-slate-500">Học phí dự kiến</span>
        <span className="text-sm font-semibold text-slate-900 tabular-nums">
          {formatVnd(lead.expectedTuition)}
        </span>
      </div>

      {/* Track & Background Tags */}
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <span
          className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${getTrackBadgeClass(
            lead.trackInterest
          )}`}
        >
          {lead.trackInterest}
        </span>
        <span className="inline-flex rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          {lead.background}
        </span>
      </div>

      {/* Status Badges: >48h Warning, Scholarship, Enrolled Class */}
      {(isStale || hasScholarship || lead.enrollmentInfo?.classCode) && (
        <div className="mt-2 flex flex-col gap-1.5">
          {isStale && (
            <div className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-2 py-1 text-xs font-medium text-red-700 tabular-nums">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>
                Quá {lead.hoursSinceLastContact}h (SLA {leadSlaHours}h)
              </span>
            </div>
          )}

          {hasScholarship && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium tabular-nums ${
                isApproved
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              <Award className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>
                {isPendingApproval
                  ? `Học bổng ${lead.scholarshipPercent}% • Chờ Trưởng phòng duyệt`
                  : `Học bổng ${lead.scholarshipPercent}% • Đã duyệt`}
              </span>
            </div>
          )}

          {currentStage === "enrolled" && lead.enrollmentInfo?.classCode && (
            <div className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 tabular-nums">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Đã xếp lớp {lead.enrollmentInfo.classCode}</span>
            </div>
          )}
        </div>
      )}

      {/* Manager/Admin Scholarship Approval Button */}
      {canApproveScholarship && isPendingApproval && (
        <button
          type="button"
          onClick={() => onApproveScholarship(lead.id)}
          className="mt-2 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-2.5 text-xs font-medium text-white transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-amber-600 active:scale-[0.97]"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          <span>Duyệt học bổng</span>
        </button>
      )}

      {/* Quick Advance Stage + Footer */}
      <div className="mt-2.5 flex flex-col gap-2 border-t border-slate-100 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-medium text-slate-500">
          {showAssigneeBadge ? (
            <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
              <User className="h-3 w-3 text-slate-400" strokeWidth={2} aria-hidden="true" />
              {lead.assigneeName}
            </span>
          ) : (
            <span>{lead.source}</span>
          )}
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="h-3 w-3 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
            {lead.lastContactAt}
          </span>
        </div>

        {canAdvance && (
          <button
            type="button"
            onClick={() => onAdvanceStage(lead)}
            className="inline-flex h-8 w-full items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#06B6D4] hover:bg-cyan-50 hover:text-[#0891B2] focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <span>Chuyển bước tiếp</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}
