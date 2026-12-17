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
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            {activeRoleData.funnelTitle}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-500">
            {activeRoleData.funnelSubtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {activeRoleData.funnelStages.map((stage) => {
          const widthPct = Math.max(8, Math.round((stage.count / maxCount) * 100));
          const barColorClass = TONE_CLASS_MAP[stage.tone] || "bg-[#2563EB]";

          return (
            <div key={stage.label} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-slate-600">{stage.label}</span>
                <span
                  className={`whitespace-nowrap font-semibold tabular-nums ${
                    stage.isWon ? "text-emerald-600" : "text-slate-800"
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
