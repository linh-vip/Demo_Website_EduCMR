import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { normalizeVietnameseText, useRole } from "../context/RoleContext";
import { STAGE_ORDER, STATUS_TO_STAGE } from "../data/mockLeadsData";
import { PipelineSummaryBar } from "../components/pipeline/PipelineSummaryBar";
import { KanbanBoard } from "../components/pipeline/KanbanBoard";
import { QuoteScholarshipModal } from "../components/pipeline/QuoteScholarshipModal";
import { EnrollConfirmModal } from "../components/pipeline/EnrollConfirmModal";
import { LostReasonModal } from "../components/pipeline/LostReasonModal";
import { LeadDetailDrawer } from "../components/leads/LeadDetailDrawer";
import { BookTrialModal } from "../components/leads/BookTrialModal";
import { AssignLeadModal } from "../components/leads/AssignLeadModal";

export function PipelinePage() {
  const {
    currentRole,
    activeRoleData,
    searchQuery,
    openAddLeadModal,
    movePipelineStage,
    quoteScholarship,
    approveScholarship,
    enrollLead,
    markLeadLost,
    addCallLog,
    bookTrialForLead,
    assignLead,
    updateLeadStatus,
    showToast,
  } = useRole();

  const [trackFilter, setTrackFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");

  const [inspectLeadId, setInspectLeadId] = useState(null);
  const [quoteModalLead, setQuoteModalLead] = useState(null);
  const [enrollModalLead, setEnrollModalLead] = useState(null);
  const [lostModalLead, setLostModalLead] = useState(null);
  const [trialModalLead, setTrialModalLead] = useState(null);
  const [assignModalLead, setAssignModalLead] = useState(null);

  const canManageTeam = currentRole === "manager" || currentRole === "admin";
  const allLeads = activeRoleData.leads || [];

  useEffect(() => {
    if (!canManageTeam) {
      setAssigneeFilter("all");
    }
  }, [canManageTeam]);

  // Only active 5-column pipeline deals (excluding lost / Tạm dừng)
  const filteredPipelineDeals = useMemo(() => {
    const query = normalizeVietnameseText(searchQuery.trim());
    const queryDigits = searchQuery.replace(/\D/g, "");

    return allLeads.filter((lead) => {
      const stage = lead.stage || STATUS_TO_STAGE[lead.status] || "new";
      if (stage === "lost" || lead.status === "Tạm dừng") {
        return false;
      }
      if (trackFilter !== "all" && lead.trackInterest !== trackFilter) {
        return false;
      }
      if (canManageTeam && assigneeFilter !== "all" && lead.assigneeId !== assigneeFilter) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = normalizeVietnameseText(
        `${lead.fullName} ${lead.phone} ${lead.trackInterest} ${lead.background} ${lead.assigneeName || ""}`
      );
      const rawPhoneDigits = lead.phone.replace(/\D/g, "");

      return (
        haystack.includes(query) ||
        (queryDigits.length > 0 && rawPhoneDigits.includes(queryDigits))
      );
    });
  }, [allLeads, trackFilter, assigneeFilter, canManageTeam, searchQuery]);

  const inspectedLead = useMemo(() => {
    if (!inspectLeadId) {
      return null;
    }
    return allLeads.find((l) => l.id === inspectLeadId) || null;
  }, [allLeads, inspectLeadId]);

  const handleMoveToStage = (leadId, targetStage) => {
    const targetLead = allLeads.find((l) => l.id === leadId);
    if (!targetLead) {
      return;
    }
    const currentStage = targetLead.stage || STATUS_TO_STAGE[targetLead.status] || "new";
    if (currentStage === targetStage) {
      return;
    }

    if (targetStage === "quote") {
      setQuoteModalLead(targetLead);
      return;
    }

    if (targetStage === "enrolled") {
      if (targetLead.scholarshipStatus === "pending") {
        showToast(
          "Chặn chuyển sang Chốt nhập học",
          `Học bổng ${targetLead.scholarshipPercent}% của ${targetLead.fullName} đang chờ Manager/Admin phê duyệt.`,
          "info"
        );
        return;
      }
      setEnrollModalLead(targetLead);
      return;
    }

    movePipelineStage(leadId, targetStage);
  };

  const handleAdvanceStage = (lead) => {
    const currentStage = lead.stage || STATUS_TO_STAGE[lead.status] || "new";
    const idx = STAGE_ORDER.indexOf(currentStage);
    if (idx < 0 || idx >= STAGE_ORDER.length - 1) {
      return;
    }
    const nextStage = STAGE_ORDER[idx + 1];
    handleMoveToStage(lead.id, nextStage);
  };

  const handleDropToLost = (leadId) => {
    const targetLead = allLeads.find((l) => l.id === leadId);
    if (!targetLead) {
      return;
    }
    setLostModalLead(targetLead);
  };

  const handleResetFilters = () => {
    setTrackFilter("all");
    setAssigneeFilter("all");
  };

  return (
    <>
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Phễu tuyển sinh Kanban (5 giai đoạn Webapp)
          </h2>
          <p className="mt-0.5 text-[13px] text-slate-500">
            {canManageTeam
              ? `Theo dõi toàn bộ phễu chuyển đổi đội ngũ Sales (${filteredPipelineDeals.length} cơ hội)`
              : `Phễu chuyển đổi cá nhân của ${activeRoleData.userName} (${filteredPipelineDeals.length} cơ hội)`}
          </p>
        </div>

        <button
          type="button"
          onClick={openAddLeadModal}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 self-start rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-500/20 transition-all duration-150 hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:self-auto lg:h-9 lg:min-h-9 lg:text-[13px]"
        >
          <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Thêm Lead mới</span>
        </button>
      </section>

      <PipelineSummaryBar
        deals={filteredPipelineDeals}
        trackFilter={trackFilter}
        onTrackChange={setTrackFilter}
        assigneeFilter={assigneeFilter}
        onAssigneeChange={setAssigneeFilter}
        showAssigneeFilter={canManageTeam}
        onResetFilters={handleResetFilters}
      />

      <KanbanBoard
        leads={filteredPipelineDeals}
        showAssigneeBadge={canManageTeam}
        canApproveScholarship={canManageTeam}
        onDropToColumn={handleMoveToStage}
        onDropToLost={handleDropToLost}
        onAdvanceStage={handleAdvanceStage}
        onApproveScholarship={approveScholarship}
        onInspectLead={(id) => setInspectLeadId(id)}
      />

      {/* Pipeline Workflow Modals */}
      <QuoteScholarshipModal
        lead={quoteModalLead}
        canApprove={canManageTeam}
        onClose={() => setQuoteModalLead(null)}
        onConfirm={quoteScholarship}
      />

      <EnrollConfirmModal
        lead={enrollModalLead}
        onClose={() => setEnrollModalLead(null)}
        onConfirm={enrollLead}
      />

      <LostReasonModal
        lead={lostModalLead}
        onClose={() => setLostModalLead(null)}
        onConfirm={markLeadLost}
      />

      {/* Integrated Lead Detail Drawer */}
      <LeadDetailDrawer
        lead={inspectedLead}
        canAssign={canManageTeam}
        onClose={() => setInspectLeadId(null)}
        onOpenBookTrial={(lead) => setTrialModalLead(lead)}
        onOpenAssignLead={(lead) => setAssignModalLead(lead)}
        onUpdateStatus={updateLeadStatus}
        onAddCallLog={addCallLog}
      />

      <BookTrialModal
        lead={trialModalLead}
        onClose={() => setTrialModalLead(null)}
        onConfirm={bookTrialForLead}
      />

      {canManageTeam && (
        <AssignLeadModal
          lead={assignModalLead}
          onClose={() => setAssignModalLead(null)}
          onConfirm={assignLead}
        />
      )}
    </>
  );
}
