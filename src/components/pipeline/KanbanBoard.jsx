import { useState } from "react";
import { ArchiveX } from "lucide-react";
import {
  formatVnd,
  PIPELINE_COLUMNS,
  STATUS_TO_STAGE,
} from "../../data/mockLeadsData";
import { DealCard } from "./DealCard";

export function KanbanBoard({
  leads,
  showAssigneeBadge,
  canApproveScholarship,
  onDropToColumn,
  onDropToLost,
  onAdvanceStage,
  onApproveScholarship,
  onInspectLead,
}) {
  const [draggingLeadId, setDraggingLeadId] = useState(null);
  const [hoveredTarget, setHoveredTarget] = useState(null);

  const handleDragStart = (event, leadId) => {
    setDraggingLeadId(leadId);
    event.dataTransfer.setData("leadId", leadId);
    event.dataTransfer.setData("text/plain", leadId);
    event.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggingLeadId(null);
    setHoveredTarget(null);
  };

  const handleColumnDragOver = (event, columnStage) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (hoveredTarget !== columnStage) {
      setHoveredTarget(columnStage);
    }
  };

  const handleColumnDragLeave = (event, columnStage) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      if (hoveredTarget === columnStage) {
        setHoveredTarget(null);
      }
    }
  };

  const handleColumnDrop = (event, targetStage) => {
    event.preventDefault();
    const droppedId =
      event.dataTransfer.getData("leadId") ||
      event.dataTransfer.getData("text/plain") ||
      draggingLeadId;
    setDraggingLeadId(null);
    setHoveredTarget(null);
    if (droppedId) {
      onDropToColumn(droppedId, targetStage);
    }
  };

  const handleLostDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (hoveredTarget !== "__lost__") {
      setHoveredTarget("__lost__");
    }
  };

  const handleLostDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      if (hoveredTarget === "__lost__") {
        setHoveredTarget(null);
      }
    }
  };

  const handleLostDrop = (event) => {
    event.preventDefault();
    const droppedId =
      event.dataTransfer.getData("leadId") ||
      event.dataTransfer.getData("text/plain") ||
      draggingLeadId;
    setDraggingLeadId(null);
    setHoveredTarget(null);
    if (droppedId) {
      onDropToLost(droppedId);
    }
  };

  return (
    <div className="relative">
      <div className="flex flex-col gap-3 md:flex-row md:overflow-x-auto md:pb-3">
        {PIPELINE_COLUMNS.map((column) => {
          const columnLeads = leads.filter(
            (lead) => (lead.stage || STATUS_TO_STAGE[lead.status]) === column.stage
          );
          const columnTotal = columnLeads.reduce(
            (sum, lead) => sum + (Number(lead.expectedTuition) || 0),
            0
          );
          const isHovered = hoveredTarget === column.stage;

          return (
            <section
              key={column.stage}
              aria-label={`Cột ${column.shortTitle}`}
              onDragOver={(e) => handleColumnDragOver(e, column.stage)}
              onDragLeave={(e) => handleColumnDragLeave(e, column.stage)}
              onDrop={(e) => handleColumnDrop(e, column.stage)}
              className={`flex w-full flex-col rounded-xl border border-t-[3px] shadow-sm transition-colors duration-150 md:w-[276px] md:shrink-0 xl:min-w-[228px] xl:flex-1 ${
                column.accentBorder
              } ${
                isHovered
                  ? "border-[#06B6D4] bg-cyan-50/40 ring-2 ring-[#06B6D4]/25"
                  : "border-slate-200 bg-slate-100/75"
              }`}
            >
              {/* Column Header */}
              <div className="flex flex-col gap-1 border-b border-slate-200/80 bg-white px-3 py-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xs font-semibold leading-snug text-slate-800">
                    {column.shortTitle}
                  </h3>
                  <span
                    className={`inline-flex h-5 min-w-6 items-center justify-center rounded-full border px-1.5 text-xs font-medium tabular-nums ${column.badgeClass}`}
                  >
                    {columnLeads.length}
                  </span>
                </div>
                <div className="text-xs font-medium text-slate-500 tabular-nums">
                  {formatVnd(columnTotal)}
                </div>
              </div>

              {/* Cards Stack */}
              <div className="flex min-h-[160px] flex-1 flex-col gap-2.5 p-2.5 md:min-h-[420px]">
                {columnLeads.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-300/80 px-3 py-6 text-center text-xs text-slate-400">
                    Kéo thẻ học viên vào đây
                  </div>
                ) : (
                  columnLeads.map((lead) => (
                    <DealCard
                      key={lead.id}
                      lead={lead}
                      isDragging={draggingLeadId === lead.id}
                      showAssigneeBadge={showAssigneeBadge}
                      canApproveScholarship={canApproveScholarship}
                      onDragStart={handleDragStart}
                      onDragEnd={handleDragEnd}
                      onAdvanceStage={onAdvanceStage}
                      onApproveScholarship={onApproveScholarship}
                      onInspectLead={onInspectLead}
                    />
                  ))
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Dropzone for Lost / Defer (Appears while dragging a card) */}
      {draggingLeadId && (
        <div
          role="region"
          aria-label="Vùng thả Từ chối hoặc Bảo lưu"
          onDragOver={handleLostDragOver}
          onDragLeave={handleLostDragLeave}
          onDrop={handleLostDrop}
          className={`fixed bottom-5 left-1/2 z-40 flex w-[min(460px,calc(100vw-32px))] -translate-x-1/2 items-center justify-center gap-2.5 rounded-xl border-2 border-dashed px-5 py-4 text-sm font-bold shadow-2xl transition-all duration-150 lg:left-[calc(50%+120px)] ${
            hoveredTarget === "__lost__"
              ? "scale-[1.02] border-red-600 bg-red-600 text-white"
              : "border-red-500 bg-red-50/95 text-red-700 backdrop-blur-sm"
          }`}
        >
          <ArchiveX className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Thả vào đây để chuyển sang Từ chối / Bảo lưu</span>
        </div>
      )}
    </div>
  );
}
