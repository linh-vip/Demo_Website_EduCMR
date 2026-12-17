import { useMemo, useState } from "react";
import { formatVnd } from "../../data/mockLeadsData";
import { formatShortMillion, TRACK_SERIES_META } from "../../data/mockReportsData";

function computeNiceAxisMax(rawMax) {
  if (rawMax <= 0) return 100000000;
  const millions = rawMax / 1000000;
  const stepMillions = millions <= 250 ? 50 : millions <= 500 ? 100 : 200;
  return Math.ceil((millions * 1.12) / stepMillions) * stepMillions * 1000000;
}

export function RevenueTrendChart({ monthlySeries, selectedTrack, periodLabel }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleTracks = useMemo(() => {
    if (!selectedTrack || selectedTrack === "all") {
      return TRACK_SERIES_META;
    }
    return TRACK_SERIES_META.filter((item) => item.key === selectedTrack);
  }, [selectedTrack]);

  const maxAxisValue = useMemo(() => {
    const peak = monthlySeries.reduce(
      (maxVal, item) => Math.max(maxVal, item.totalRevenue, item.kpiTarget),
      0
    );
    return computeNiceAxisMax(peak);
  }, [monthlySeries]);

  const svgWidth = 640;
  const svgHeight = 300;
  const padLeft = 56;
  const padRight = 20;
  const padTop = 24;
  const padBottom = 42;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;
  const colWidth = plotWidth / Math.max(1, monthlySeries.length);
  const barWidth = Math.min(46, colWidth * 0.52);

  const valueToY = (val) => {
    const ratio = Math.min(1, Math.max(0, val / maxAxisValue));
    return padTop + plotHeight * (1 - ratio);
  };

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    value: Math.round(maxAxisValue * ratio),
    y: padTop + plotHeight * (1 - ratio),
  }));

  const targetLinePoints = monthlySeries
    .map((item, idx) => {
      const cx = padLeft + colWidth * idx + colWidth / 2;
      const cy = valueToY(item.kpiTarget);
      return `${cx},${cy}`;
    })
    .join(" ");

  const hoveredItem = activeIndex !== null ? monthlySeries[activeIndex] : null;
  const tooltipAlignRight = activeIndex !== null && activeIndex >= 3;

  return (
    <article className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Xu hướng Doanh thu &amp; Mục tiêu KPI (6 tháng gần nhất)
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-500">
            Cột chồng doanh thu theo mảng Webapp so với đường KPI mục tiêu • Đang lọc:{" "}
            <span className="font-semibold text-slate-700">{periodLabel}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-600">
          {visibleTracks.map((track) => (
            <span key={track.key} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-xs"
                style={{ backgroundColor: track.color }}
                aria-hidden="true"
              />
              <span>
                {track.label
                  .replace(" Webapp", "")
                  .replace(" ReactJS", "")
                  .replace(" Laravel/Node", "")}
              </span>
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-slate-900" aria-hidden="true" />
            <span>Mục tiêu KPI</span>
          </span>
        </div>
      </div>

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label="Biểu đồ cột chồng doanh thu 6 tháng gần nhất và đường mục tiêu KPI"
          className="h-auto w-full select-none overflow-visible"
        >
          <defs>
            {monthlySeries.map((item) => {
              const totalH = plotHeight - (valueToY(item.totalRevenue) - padTop);
              const topY = valueToY(item.totalRevenue);
              return (
                <clipPath key={`clip-${item.key}`} id={`bar-clip-${item.key}`}>
                  <rect
                    x={-barWidth / 2}
                    y={topY}
                    width={barWidth}
                    height={Math.max(0, totalH)}
                    rx="5"
                    ry="5"
                  />
                </clipPath>
              );
            })}
          </defs>

          {/* Horizontal Gridlines & Y-Axis Ticks */}
          {yTicks.map((tick) => (
            <g key={tick.value}>
              <line
                x1={padLeft}
                y1={tick.y}
                x2={svgWidth - padRight}
                y2={tick.y}
                stroke={tick.value === 0 ? "#cbd5e1" : "#f1f5f9"}
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={tick.y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[11px] font-medium tabular-nums"
              >
                {tick.value === 0 ? "0" : formatShortMillion(tick.value)}
              </text>
            </g>
          ))}

          {/* Bars per Month */}
          {monthlySeries.map((item, idx) => {
            const cx = padLeft + colWidth * idx + colWidth / 2;
            const isHovered = activeIndex === idx;
            const barOpacity = item.isSelectedPeriod || isHovered ? 1 : 0.45;

            let cumulativeRevenue = 0;
            const segments = visibleTracks.map((trackMeta) => {
              const segVal = item.tracks[trackMeta.key] || 0;
              const segBottomY = valueToY(cumulativeRevenue);
              cumulativeRevenue += segVal;
              const segTopY = valueToY(cumulativeRevenue);
              return {
                key: trackMeta.key,
                color: trackMeta.color,
                y: segTopY,
                height: Math.max(0, segBottomY - segTopY),
              };
            });

            return (
              <g
                key={item.key}
                tabIndex={0}
                role="button"
                aria-label={`${item.fullLabel}: Thực thu ${formatVnd(item.totalRevenue)}, mục tiêu ${formatVnd(item.kpiTarget)}, đạt ${item.attainmentPct}% KPI`}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(idx)}
                onBlur={() => setActiveIndex(null)}
                className="cursor-pointer focus:outline-none"
              >
                {/* Hover column backdrop */}
                <rect
                  x={padLeft + colWidth * idx + 4}
                  y={padTop - 6}
                  width={Math.max(0, colWidth - 8)}
                  height={plotHeight + 12}
                  rx="8"
                  fill={isHovered ? "rgba(6, 182, 212, 0.08)" : "transparent"}
                  className="transition-colors duration-150"
                />

                {/* Stacked Bar Segments clipped with top radius */}
                <g
                  transform={`translate(${cx}, 0)`}
                  clipPath={`url(#bar-clip-${item.key})`}
                  opacity={barOpacity}
                  className="transition-opacity duration-150"
                >
                  {segments.map((seg) => (
                    <rect
                      key={seg.key}
                      x={-barWidth / 2}
                      y={seg.y}
                      width={barWidth}
                      height={seg.height}
                      fill={seg.color}
                    />
                  ))}
                </g>

                {/* Active / Current Month Marker Ring */}
                {item.isCurrentMonth && (
                  <rect
                    x={cx - barWidth / 2 - 2}
                    y={valueToY(item.totalRevenue) - 2}
                    width={barWidth + 4}
                    height={Math.max(4, padTop + plotHeight - valueToY(item.totalRevenue) + 2)}
                    rx="6"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                    opacity={isHovered ? 1 : 0.75}
                  />
                )}

                {/* X-Axis Month Label */}
                <text
                  x={cx}
                  y={svgHeight - 16}
                  textAnchor="middle"
                  className={`text-[12px] tabular-nums ${
                    item.isSelectedPeriod || isHovered
                      ? "fill-slate-800 font-semibold"
                      : "fill-slate-400 font-medium"
                  }`}
                >
                  {item.label}
                </text>
              </g>
            );
          })}

          {/* KPI Target Trend Line */}
          <polyline
            fill="none"
            stroke="#0F172A"
            strokeWidth="2.25"
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={targetLinePoints}
            className="pointer-events-none"
          />

          {/* KPI Target Nodes */}
          {monthlySeries.map((item, idx) => {
            const cx = padLeft + colWidth * idx + colWidth / 2;
            const cy = valueToY(item.kpiTarget);
            const isHovered = activeIndex === idx;
            return (
              <circle
                key={`dot-${item.key}`}
                cx={cx}
                cy={cy}
                r={isHovered ? 5.5 : 4}
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2.25"
                className="pointer-events-none transition-all duration-150"
              />
            );
          })}
        </svg>

        {/* Floating Tooltip */}
        {hoveredItem && (
          <div
            role="status"
            aria-live="polite"
            className={`pointer-events-none absolute top-2 z-10 w-60 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-xs transition-all duration-150 ${
              tooltipAlignRight ? "left-4" : "right-4"
            }`}
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
              <span className="text-xs font-bold text-slate-900">{hoveredItem.fullLabel}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                  hoveredItem.attainmentPct >= 95
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-blue-50 text-[#2563EB]"
                }`}
              >
                {hoveredItem.attainmentPct}% KPI
              </span>
            </div>

            <div className="mt-2 flex flex-col gap-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Thực thu:</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {formatVnd(hoveredItem.totalRevenue)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Mục tiêu KPI:</span>
                <span className="font-medium text-slate-700 tabular-nums">
                  {formatVnd(hoveredItem.kpiTarget)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Số học viên chốt:</span>
                <span className="font-semibold text-slate-800 tabular-nums">
                  {hoveredItem.enrolled} học viên
                </span>
              </div>
            </div>

            {visibleTracks.length > 1 && (
              <div className="mt-2 flex flex-col gap-1 border-t border-slate-100 pt-1.5 text-[11px]">
                {visibleTracks.map((trackMeta) => (
                  <div key={trackMeta.key} className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: trackMeta.color }}
                      />
                      <span>{trackMeta.label.replace(" Webapp", "")}</span>
                    </span>
                    <span className="font-medium text-slate-800 tabular-nums">
                      {formatVnd(hoveredItem.tracks[trackMeta.key] || 0)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
