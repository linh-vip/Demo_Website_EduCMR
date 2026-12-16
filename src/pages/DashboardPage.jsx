import { KpiCardGrid } from "../components/dashboard/KpiCardGrid";
import { FunnelChartCard } from "../components/dashboard/FunnelChartCard";
import { TechDemandDonutCard } from "../components/dashboard/TechDemandDonutCard";
import { FollowUpTableCard } from "../components/dashboard/FollowUpTableCard";

export function DashboardPage() {
  return (
    <>
      <KpiCardGrid />

      <section
        aria-label="Biểu đồ tuyển sinh và nhu cầu khóa học"
        className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,6fr)_minmax(0,4fr)] lg:gap-5"
      >
        <FunnelChartCard />
        <TechDemandDonutCard />
      </section>

      <FollowUpTableCard />
    </>
  );
}
