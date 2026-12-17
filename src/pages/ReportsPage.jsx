import { useMemo, useState } from "react";
import { ChannelRoiCard } from "../components/reports/ChannelRoiCard";
import { ReportFilterBar } from "../components/reports/ReportFilterBar";
import { RevenueKpiGrid } from "../components/reports/RevenueKpiGrid";
import { RevenueTrendChart } from "../components/reports/RevenueTrendChart";
import { SalesLeaderboardTable } from "../components/reports/SalesLeaderboardTable";
import { useRole } from "../context/RoleContext";
import {
  buildReportSnapshot,
  exportReportCsv,
  REPORT_PERIOD_OPTIONS,
  REPORT_TRACK_OPTIONS,
} from "../data/mockReportsData";

export function ReportsPage() {
  const { currentRole, activeRoleData, users, systemConfig, showToast } = useRole();
  const [selectedPeriod, setSelectedPeriod] = useState("month_12_2026");
  const [selectedTrack, setSelectedTrack] = useState("all");
  const [isExporting, setIsExporting] = useState(false);

  const isAdmin = currentRole === "admin";
  const leadSlaHours = Number(systemConfig?.leadSlaHours ?? 48);

  const snapshot = useMemo(
    () =>
      buildReportSnapshot({
        period: selectedPeriod,
        track: selectedTrack,
        liveLeads: activeRoleData.leads || [],
        liveStudents: activeRoleData.students || [],
        liveUsers: users || [],
        leadSlaHours,
      }),
    [
      selectedPeriod,
      selectedTrack,
      activeRoleData.leads,
      activeRoleData.students,
      users,
      leadSlaHours,
    ]
  );

  const periodLabel =
    REPORT_PERIOD_OPTIONS.find((item) => item.value === selectedPeriod)?.label ||
    "Tháng 12/2026";
  const trackLabel =
    REPORT_TRACK_OPTIONS.find((item) => item.value === selectedTrack)?.label ||
    "Tất cả mảng Webapp";

  const handleResetFilters = () => {
    setSelectedPeriod("month_12_2026");
    setSelectedTrack("all");
  };

  const handleExportExcel = () => {
    setIsExporting(true);
    try {
      exportReportCsv({
        snapshot,
        periodLabel,
        trackLabel,
      });
      showToast(
        "Đã xuất báo cáo Excel thành công",
        `Tệp EduCRM-BaoCao-${selectedPeriod}.csv (${trackLabel}) đã sẵn sàng.`,
        "success"
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <ReportFilterBar
        selectedPeriod={selectedPeriod}
        selectedTrack={selectedTrack}
        onChangePeriod={setSelectedPeriod}
        onChangeTrack={setSelectedTrack}
        onResetFilters={handleResetFilters}
        onExportExcel={handleExportExcel}
        isExporting={isExporting}
      />

      <RevenueKpiGrid
        kpis={snapshot.kpis}
        internalFinance={snapshot.internalFinance}
        isAdmin={isAdmin}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <RevenueTrendChart
            monthlySeries={snapshot.monthlySeries}
            selectedTrack={selectedTrack}
            periodLabel={periodLabel}
          />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <ChannelRoiCard channels={snapshot.channels} isAdmin={isAdmin} />
        </div>
      </div>

      <SalesLeaderboardTable
        rows={snapshot.salesLeaderboard}
        leadSlaHours={leadSlaHours}
      />
    </div>
  );
}
