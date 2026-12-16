import { useRole } from "../../context/RoleContext";

const TONE_CLASS_MAP = {
  "blue-1": "bg-[#2563EB]",
  "blue-2": "bg-[#0284C7]",
  "blue-3": "bg-[#06B6D4]",
  "blue-4": "bg-[#EC4899]",
  won: "bg-[#10B981]",
};

function formatTwoDigits(value) {
  return String(value).padStart(2, "0");
}

export function FunnelChartCard() {
  const { activeRoleData } = useRole();
  const maxCount = Math.max(...activeRoleData.funnelStages.map((s) => s.count), 1);

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] sm:p-5">
      <div className="mb-3.5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-bold tracking-tight text-slate-900">
            {activeRoleData.funnelTitle}
          </h2>
          <p className="mt-0.5 text-[12.5px] text-slate-500">
            {activeRoleData.funnelSubtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {activeRoleData.funnelStages.map((stage) => {
          const widthPct = Math.max(8, Math.round((stage.count / maxCount) * 100));
          const barColorClass = TONE_CLASS_MAP[stage.tone] || "bg-blue-600";

          return (
            <div key={stage.label} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <span className="font-medium text-slate-900">{stage.label}</span>
                <span
                  className={`whitespace-nowrap font-bold tabular-nums ${
                    stage.isWon ? "text-[#059669]" : "text-slate-600"
                  }`}
                >
                  {formatTwoDigits(stage.count)} {stage.unit}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ease-out ${barColorClass}`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
