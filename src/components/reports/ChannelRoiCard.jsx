import { Globe, Megaphone, Sparkles, Users } from "lucide-react";
import { formatVnd } from "../../data/mockLeadsData";

const CHANNEL_ICON_MAP = {
  "fb-ads": Megaphone,
  "tech-workshop": Sparkles,
  website: Globe,
  "alumni-referral": Users,
};

export function ChannelRoiCard({ channels, isAdmin = false }) {
  const bestConversionChannel = channels.reduce(
    (best, item) => (item.conversionRate > (best?.conversionRate ?? -1) ? item : best),
    null
  );
  const topRevenueChannel = channels.reduce(
    (best, item) => (item.revenue > (best?.revenue ?? -1) ? item : best),
    null
  );

  return (
    <article className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-800">
            Hiệu quả Kênh tuyển sinh
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-500">
            Tỷ trọng doanh thu, tỷ lệ chuyển đổi &amp; hệ số ROI theo nguồn Lead
          </p>
        </div>

        <ul className="flex flex-col gap-3.5">
          {channels.map((channel) => {
            const IconComponent = CHANNEL_ICON_MAP[channel.id] || Globe;

            return (
              <li
                key={channel.id}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition-colors hover:border-slate-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${channel.badgeClass}`}
                    >
                      <IconComponent className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900">
                        {channel.name}
                      </div>
                      <div className="truncate text-xs text-slate-500">{channel.subtitle}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-900 tabular-nums">
                      {formatVnd(channel.revenue)}
                    </div>
                    <div className="text-xs font-medium text-slate-500 tabular-nums">
                      {channel.revenueSharePct}% tỷ trọng
                    </div>
                  </div>
                </div>

                <div
                  className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200/80"
                  role="progressbar"
                  aria-valuenow={Math.round(channel.revenueSharePct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Tỷ trọng doanh thu kênh ${channel.name}`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${channel.barClass}`}
                    style={{ width: `${Math.min(100, channel.revenueSharePct)}%` }}
                  />
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-600 tabular-nums">
                    Chốt <strong className="font-semibold text-slate-900">{channel.enrolled}</strong> /{" "}
                    {channel.leads} Lead
                  </span>

                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-700 tabular-nums">
                      ROI {channel.roiRatio}x
                    </span>
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-semibold tabular-nums ${
                        channel.conversionRate >= 30
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-blue-200 bg-blue-50 text-[#2563EB]"
                      }`}
                    >
                      {channel.conversionRate}% chốt
                    </span>
                  </div>
                </div>

                {isAdmin && (
                  <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-2.5 text-[11px]">
                    <div>
                      <span className="text-slate-500">Chi phí QC &amp; VH</span>
                      <div className="font-semibold text-slate-800 tabular-nums">
                        {formatVnd(channel.totalChannelCost)}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-500">CAC / Học viên</span>
                      <div className="font-semibold text-[#0891B2] tabular-nums">
                        {formatVnd(channel.cac)}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500">Biên LN gộp</span>
                      <div className="font-bold text-[#EC4899] tabular-nums">
                        {channel.grossMarginPct}%
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {bestConversionChannel && topRevenueChannel && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
          <strong className="font-semibold text-slate-800">{bestConversionChannel.name}</strong> dẫn
          đầu tỷ lệ chuyển đổi (
          <span className="font-semibold text-emerald-700 tabular-nums">
            {bestConversionChannel.conversionRate}%
          </span>
          ), trong khi{" "}
          <strong className="font-semibold text-slate-800">{topRevenueChannel.name}</strong> đóng góp
          doanh thu lớn nhất (
          <span className="font-semibold text-[#2563EB] tabular-nums">
            {topRevenueChannel.revenueSharePct}%
          </span>
          ).
        </div>
      )}
    </article>
  );
}
