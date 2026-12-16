import { useRole } from "../../context/RoleContext";

export function TechDemandDonutCard() {
  const { activeRoleData } = useRole();

  const fullstack = activeRoleData.tracks["Fullstack Webapp"] || 0;
  const frontend = activeRoleData.tracks["Frontend ReactJS"] || 0;
  const backend = activeRoleData.tracks["Backend Laravel/Node"] || 0;
  const total = fullstack + frontend + backend;

  const pctFullstack = total ? Math.round((fullstack / total) * 100) : 0;
  const pctFrontend = total ? Math.round((frontend / total) * 100) : 0;
  const pctBackend = total ? Math.max(0, 100 - pctFullstack - pctFrontend) : 0;

  // SVG Circle geometry: r=58, circumference = 2 * PI * 58 ≈ 364.42
  const radius = 58;
  const circumference = 2 * Math.PI * radius;

  const fullstackLen = total ? (fullstack / total) * circumference : 0;
  const frontendLen = total ? (frontend / total) * circumference : 0;
  const backendLen = total ? (backend / total) * circumference : 0;

  const unitLabel = activeRoleData.roleKey === "mentor" ? "Học viên" : "Leads";

  const legendEntries = [
    {
      label: "Fullstack Webapp",
      dotClass: "bg-[#2563EB]",
      pct: pctFullstack,
      count: fullstack,
    },
    {
      label: "Frontend ReactJS",
      dotClass: "bg-[#0EA5E9]",
      pct: pctFrontend,
      count: frontend,
    },
    {
      label: "Backend Laravel/Node",
      dotClass: "bg-[#16A34A]",
      pct: pctBackend,
      count: backend,
    },
  ];

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] sm:p-5">
      <div className="mb-3.5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-bold tracking-tight text-slate-900">
            {activeRoleData.donutTitle}
          </h2>
          <p className="mt-0.5 text-[12.5px] text-slate-500">
            {activeRoleData.donutSubtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-[18px] pt-1 sm:flex-row sm:gap-6 lg:flex-col lg:gap-5">
        <div
          role="img"
          aria-label={`Biểu đồ tròn phân bổ mảng Webapp: Fullstack ${pctFullstack}%, Frontend ${pctFrontend}%, Backend ${pctBackend}%`}
          className="relative flex h-[156px] w-[156px] shrink-0 items-center justify-center lg:h-[164px] lg:w-[164px]"
        >
          <svg viewBox="0 0 156 156" className="h-full w-full -rotate-90">
            <circle
              cx="78"
              cy="78"
              r={radius}
              fill="none"
              stroke="#f1f5f9"
              strokeWidth="26"
            />
            {total > 0 && (
              <>
                <circle
                  cx="78"
                  cy="78"
                  r={radius}
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="26"
                  strokeDasharray={`${fullstackLen} ${circumference}`}
                  strokeDashoffset={0}
                  className="transition-all duration-300 ease-out"
                />
                <circle
                  cx="78"
                  cy="78"
                  r={radius}
                  fill="none"
                  stroke="#0EA5E9"
                  strokeWidth="26"
                  strokeDasharray={`${frontendLen} ${circumference}`}
                  strokeDashoffset={-fullstackLen}
                  className="transition-all duration-300 ease-out"
                />
                <circle
                  cx="78"
                  cy="78"
                  r={radius}
                  fill="none"
                  stroke="#16A34A"
                  strokeWidth="26"
                  strokeDasharray={`${backendLen} ${circumference}`}
                  strokeDashoffset={-(fullstackLen + frontendLen)}
                  className="transition-all duration-300 ease-out"
                />
              </>
            )}
          </svg>

          <div className="absolute flex h-[102px] w-[102px] flex-col items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)] lg:h-[108px] lg:w-[108px]">
            <span className="text-[17px] font-bold leading-tight text-slate-900 tabular-nums lg:text-lg">
              {total} {unitLabel}
            </span>
            <span className="text-[11.5px] font-medium text-slate-500">
              {activeRoleData.donutScope}
            </span>
          </div>
        </div>

        <ul className="flex w-full flex-col gap-2.5">
          {legendEntries.map((entry) => (
            <li
              key={entry.label}
              className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2"
            >
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-[3px] ${entry.dotClass}`}
              />
              <span className="flex-1 text-[12.5px] font-medium text-slate-900">
                {entry.label}
              </span>
              <span className="text-[12.5px] font-bold text-slate-600 tabular-nums">
                {entry.pct}% ({entry.count})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
