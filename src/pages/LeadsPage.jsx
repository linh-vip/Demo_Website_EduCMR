import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { normalizeVietnameseText, useRole } from "../context/RoleContext";
import { LeadSummaryStats } from "../components/leads/LeadSummaryStats";
import { LeadFilterBar } from "../components/leads/LeadFilterBar";
import { LeadTable } from "../components/leads/LeadTable";
import { LeadDetailDrawer } from "../components/leads/LeadDetailDrawer";
import { BookTrialModal } from "../components/leads/BookTrialModal";
import { AssignLeadModal } from "../components/leads/AssignLeadModal";
import { DeleteLeadModal } from "../components/leads/DeleteLeadModal";

const PAGE_SIZE = 6;

export function LeadsPage() {
  const { id: routeLeadId } = useParams();
  const navigate = useNavigate();

  const {
    currentRole,
    activeRoleData,
    systemConfig,
    searchQuery,
    setSearchQuery,
    openAddLeadModal,
    addCallLog,
    bookTrialForLead,
    assignLead,
    deleteLead,
    updateLeadStatus,
    showToast,
  } = useRole();

  const [trackFilter, setTrackFilter] = useState("all");
  const [backgroundFilter, setBackgroundFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const [trialModalLead, setTrialModalLead] = useState(null);
  const [assignModalLead, setAssignModalLead] = useState(null);
  const [deleteModalLead, setDeleteModalLead] = useState(null);

  const canManageTeam = currentRole === "manager" || currentRole === "admin";
  const canDeleteLead = currentRole === "admin";
  const allLeads = activeRoleData.leads || [];

  const activeLead = useMemo(() => {
    if (!routeLeadId) {
      return null;
    }
    return allLeads.find((item) => item.id === routeLeadId) || null;
  }, [allLeads, routeLeadId]);

  useEffect(() => {
    if (routeLeadId && !activeLead) {
      showToast(
        "Không tìm thấy hồ sơ Lead trong phạm vi quyền hiện tại",
        "Đã quay lại danh sách Học viên tiềm năng.",
        "info"
      );
      navigate("/leads", { replace: true });
    }
  }, [routeLeadId, activeLead, navigate, showToast]);

  // Reset pagination when role or any filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [
    currentRole,
    searchQuery,
    trackFilter,
    backgroundFilter,
    statusFilter,
    sourceFilter,
    assigneeFilter,
  ]);

  // Reset assignee filter if switching to Sales
  useEffect(() => {
    if (!canManageTeam) {
      setAssigneeFilter("all");
    }
  }, [canManageTeam]);

  const summaryStats = useMemo(() => {
    const scopeLeads =
      canManageTeam && assigneeFilter !== "all"
        ? allLeads.filter((l) => l.assigneeId === assigneeFilter)
        : allLeads;

    return {
      all: scopeLeads.length,
      "Mới - Chưa gọi": scopeLeads.filter((l) => l.status === "Mới - Chưa gọi").length,
      "Đang tư vấn lộ trình": scopeLeads.filter(
        (l) => l.status === "Đang tư vấn lộ trình"
      ).length,
      "Đã hẹn học thử / Test": scopeLeads.filter(
        (l) => l.status === "Đã hẹn học thử / Test"
      ).length,
    };
  }, [allLeads, canManageTeam, assigneeFilter]);

  const filteredLeads = useMemo(() => {
    const query = normalizeVietnameseText(searchQuery.trim());
    const queryDigits = searchQuery.replace(/\D/g, "");

    return allLeads.filter((lead) => {
      if (trackFilter !== "all" && lead.trackInterest !== trackFilter) {
        return false;
      }
      if (backgroundFilter !== "all" && lead.background !== backgroundFilter) {
        return false;
      }
      if (statusFilter !== "all" && lead.status !== statusFilter) {
        return false;
      }
      if (sourceFilter !== "all" && lead.source !== sourceFilter) {
        return false;
      }
      if (canManageTeam && assigneeFilter !== "all" && lead.assigneeId !== assigneeFilter) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = normalizeVietnameseText(
        `${lead.fullName} ${lead.phone} ${lead.email || ""} ${lead.goal || ""} ${lead.trackInterest} ${lead.background} ${lead.source} ${lead.assigneeName || ""}`
      );
      const rawPhoneDigits = lead.phone.replace(/\D/g, "");

      return (
        haystack.includes(query) ||
        (queryDigits.length > 0 && rawPhoneDigits.includes(queryDigits))
      );
    });
  }, [
    allLeads,
    searchQuery,
    trackFilter,
    backgroundFilter,
    statusFilter,
    sourceFilter,
    assigneeFilter,
    canManageTeam,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedLeads = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredLeads.slice(start, start + PAGE_SIZE);
  }, [filteredLeads, safePage]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setTrackFilter("all");
    setBackgroundFilter("all");
    setStatusFilter("all");
    setSourceFilter("all");
    setAssigneeFilter("all");
    setCurrentPage(1);
  }, [setSearchQuery]);

  const handleOpenDetail = useCallback(
    (leadId) => {
      navigate(`/leads/${leadId}`);
    },
    [navigate]
  );

  const handleCloseDrawer = useCallback(() => {
    navigate("/leads");
  }, [navigate]);

  return (
    <>
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Quản lý Học viên tiềm năng (Leads)
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            {canManageTeam
              ? `Đang xem danh sách Lead toàn đội Sales (${allLeads.length} hồ sơ) • Hỗ trợ chia Lead & theo dõi nhật ký`
              : `Hồ sơ Lead do ${activeRoleData.userName} phụ trách (${allLeads.length} hồ sơ)`}
          </p>
        </div>

        <button
          type="button"
          onClick={openAddLeadModal}
          className="inline-flex h-10 items-center justify-center gap-1.5 self-start rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:self-auto"
        >
          <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Thêm Lead mới</span>
        </button>
      </section>

      <LeadSummaryStats
        stats={summaryStats}
        activeStatusFilter={statusFilter}
        onSelectStatus={setStatusFilter}
      />

      <LeadFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        trackFilter={trackFilter}
        onTrackChange={setTrackFilter}
        backgroundFilter={backgroundFilter}
        onBackgroundChange={setBackgroundFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        sourceFilter={sourceFilter}
        onSourceChange={setSourceFilter}
        assigneeFilter={assigneeFilter}
        onAssigneeChange={setAssigneeFilter}
        showAssigneeFilter={canManageTeam}
        onResetFilters={handleResetFilters}
      />

      <LeadTable
        leads={paginatedLeads}
        totalFilteredCount={filteredLeads.length}
        currentPage={safePage}
        totalPages={totalPages}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
        showAssigneeColumn={canManageTeam}
        canDeleteLead={canDeleteLead}
        onOpenDetail={handleOpenDetail}
        onOpenBookTrial={(lead) => setTrialModalLead(lead)}
        onOpenAssignLead={(lead) => setAssignModalLead(lead)}
        onRequestDeleteLead={(lead) => setDeleteModalLead(lead)}
        onResetFilters={handleResetFilters}
      />

      <LeadDetailDrawer
        lead={activeLead}
        canAssign={canManageTeam}
        onClose={handleCloseDrawer}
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

      {canDeleteLead && (
        <DeleteLeadModal
          lead={deleteModalLead}
          requireDeleteReason={Boolean(systemConfig?.requireDeleteReason)}
          onClose={() => setDeleteModalLead(null)}
          onConfirm={deleteLead}
        />
      )}
    </>
  );
}
