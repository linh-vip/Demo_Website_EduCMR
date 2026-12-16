import { useEffect, useMemo, useState } from "react";
import { CalendarPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { normalizeVietnameseText, useRole } from "../context/RoleContext";
import { TRIAL_CATEGORIES } from "../data/mockTrialsData";
import { TrialSummaryBar } from "../components/trials/TrialSummaryBar";
import { TrialFilterBar } from "../components/trials/TrialFilterBar";
import { TrialScheduleTable } from "../components/trials/TrialScheduleTable";
import { ScheduleTrialModal } from "../components/trials/ScheduleTrialModal";
import { AssessmentResultModal } from "../components/trials/AssessmentResultModal";

export function TrialAssessmentsPage() {
  const navigate = useNavigate();
  const {
    currentRole,
    activeRoleData,
    searchQuery,
    setSearchQuery,
    scheduleTrial,
    confirmTrialAttendance,
    rescheduleTrial,
    submitTrialAssessment,
    moveTrialToQuote,
    showToast,
  } = useRole();

  const [activeCategory, setActiveCategory] = useState("demo");
  const [formatFilter, setFormatFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [trackFilter, setTrackFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");

  const [scheduleModalState, setScheduleModalState] = useState({
    isOpen: false,
    mode: "create",
    targetTrial: null,
  });
  const [assessmentTrialId, setAssessmentTrialId] = useState(null);

  const showSalesTools = currentRole === "manager" || currentRole === "admin";
  const canGrade = currentRole === "mentor" || currentRole === "admin";

  const allTrials = activeRoleData.trials || [];
  const availableLeads = activeRoleData.leads || [];

  useEffect(() => {
    if (!showSalesTools) {
      setAssigneeFilter("all");
    }
  }, [showSalesTools]);

  // Count per category tab
  const categoryCounts = useMemo(
    () => ({
      demo: allTrials.filter((t) => t.category === "demo").length,
      test: allTrials.filter((t) => t.category === "test").length,
    }),
    [allTrials]
  );

  // Trials inside active tab filtered by search, format, track, assignee (before statusFilter)
  const tabBaseFiltered = useMemo(() => {
    const query = normalizeVietnameseText(searchQuery.trim());
    const queryDigits = searchQuery.replace(/\D/g, "");

    return allTrials.filter((trial) => {
      if (trial.category !== activeCategory) {
        return false;
      }
      if (formatFilter !== "all" && trial.format !== formatFilter) {
        return false;
      }
      if (trackFilter !== "all" && trial.trackInterest !== trackFilter) {
        return false;
      }
      if (showSalesTools && assigneeFilter !== "all" && trial.assigneeId !== assigneeFilter) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = normalizeVietnameseText(
        `${trial.studentName} ${trial.phone} ${trial.sessionTitle} ${trial.mentorName} ${trial.trackInterest} ${trial.assigneeName || ""}`
      );
      const rawPhoneDigits = trial.phone.replace(/\D/g, "");

      return (
        haystack.includes(query) ||
        (queryDigits.length > 0 && rawPhoneDigits.includes(queryDigits))
      );
    });
  }, [
    allTrials,
    activeCategory,
    formatFilter,
    trackFilter,
    assigneeFilter,
    showSalesTools,
    searchQuery,
  ]);

  const summaryStats = useMemo(
    () => ({
      all: tabBaseFiltered.length,
      "Chờ xác nhận": tabBaseFiltered.filter((t) => t.attendanceStatus === "Chờ xác nhận")
        .length,
      "Đã tham gia": tabBaseFiltered.filter((t) => t.attendanceStatus === "Đã tham gia")
        .length,
      "Vắng mặt": tabBaseFiltered.filter((t) => t.attendanceStatus === "Vắng mặt").length,
    }),
    [tabBaseFiltered]
  );

  const visibleTrials = useMemo(() => {
    if (statusFilter === "all") {
      return tabBaseFiltered;
    }
    return tabBaseFiltered.filter((t) => t.attendanceStatus === statusFilter);
  }, [tabBaseFiltered, statusFilter]);

  const activeAssessmentTrial = useMemo(() => {
    if (!assessmentTrialId) {
      return null;
    }
    return allTrials.find((t) => t.id === assessmentTrialId) || null;
  }, [allTrials, assessmentTrialId]);

  const handleCopyMeetLink = async (trial) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(trial.meetingLink);
      }
      showToast(
        "Đã sao chép link phòng học",
        `${trial.studentName}: ${trial.meetingLink}`,
        "info"
      );
    } catch {
      showToast("Link phòng học", trial.meetingLink, "info");
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setFormatFilter("all");
    setStatusFilter("all");
    setTrackFilter("all");
    setAssigneeFilter("all");
  };

  return (
    <>
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Quản lý Lớp học thử trải nghiệm &amp; Test đầu vào
          </h2>
          <p className="mt-0.5 text-[13px] text-slate-500">
            {canGrade
              ? `Chế độ ${activeRoleData.roleLabel}: Được phép chấm điểm & cập nhật phiếu đánh giá đầu vào`
              : `Chế độ ${activeRoleData.roleLabel}: Theo dõi lịch hẹn, xác nhận tham gia & xem phiếu đánh giá`}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setScheduleModalState({
              isOpen: true,
              mode: "create",
              targetTrial: null,
            })
          }
          className="inline-flex min-h-11 items-center justify-center gap-1.5 self-start rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-500/20 transition-all duration-150 hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:self-auto lg:h-9 lg:min-h-9 lg:text-[13px]"
        >
          <CalendarPlus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Đăng ký Học thử / Test</span>
        </button>
      </section>

      {/* 2 Main Category Tabs */}
      <div
        role="tablist"
        aria-label="Phân loại Lớp học thử trải nghiệm và Test đầu vào"
        className="grid grid-cols-1 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 sm:inline-flex sm:self-start"
      >
        {TRIAL_CATEGORIES.map((tab) => {
          const isSelected = activeCategory === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveCategory(tab.key);
                setStatusFilter("all");
              }}
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#2563EB] lg:min-h-9 lg:py-1.5 ${
                isSelected
                  ? "border border-cyan-200/80 bg-white text-[#2563EB] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                  isSelected
                    ? "bg-cyan-50 text-[#0891B2]"
                    : "bg-slate-200/80 text-slate-600"
                }`}
              >
                {categoryCounts[tab.key]}
              </span>
            </button>
          );
        })}
      </div>

      <TrialSummaryBar
        stats={summaryStats}
        activeStatusFilter={statusFilter}
        onSelectStatus={setStatusFilter}
      />

      <TrialFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        formatFilter={formatFilter}
        onFormatChange={setFormatFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        trackFilter={trackFilter}
        onTrackChange={setTrackFilter}
        assigneeFilter={assigneeFilter}
        onAssigneeChange={setAssigneeFilter}
        showAssigneeFilter={showSalesTools}
        onResetFilters={handleResetFilters}
      />

      <TrialScheduleTable
        trials={visibleTrials}
        canGrade={canGrade}
        showSalesColumn={showSalesTools}
        onConfirmAttendance={confirmTrialAttendance}
        onRescheduleTrial={(trial) =>
          setScheduleModalState({
            isOpen: true,
            mode: "reschedule",
            targetTrial: trial,
          })
        }
        onOpenAssessment={(trial) => setAssessmentTrialId(trial.id)}
        onCopyMeetLink={handleCopyMeetLink}
        onResetFilters={handleResetFilters}
      />

      <ScheduleTrialModal
        isOpen={scheduleModalState.isOpen}
        mode={scheduleModalState.mode}
        initialCategory={activeCategory}
        rescheduleTarget={scheduleModalState.targetTrial}
        leads={availableLeads}
        onClose={() =>
          setScheduleModalState({ isOpen: false, mode: "create", targetTrial: null })
        }
        onCreate={scheduleTrial}
        onReschedule={rescheduleTrial}
      />

      <AssessmentResultModal
        trial={activeAssessmentTrial}
        canGrade={canGrade}
        canMoveToQuote={currentRole !== "mentor"}
        onClose={() => setAssessmentTrialId(null)}
        onSubmitGrade={submitTrialAssessment}
        onMoveToQuote={(trial) => {
          moveTrialToQuote(trial);
          setAssessmentTrialId(null);
          navigate("/pipeline");
        }}
      />
    </>
  );
}
