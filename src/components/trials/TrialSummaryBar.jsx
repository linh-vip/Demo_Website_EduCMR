import { Calendar, CheckCircle2, Clock, UserX } from "lucide-react";

const TRIAL_STAT_CARDS = [
  {
    key: "all",
    label: "Tổng lịch tuần này",
    subtext: "Trong tab đang chọn",
    icon: Calendar,
    iconWrapClass: "bg-slate-100 text-slate-800",
    activeClass: "border-slate-800 ring-2 ring-slate-900/10",
    countClass: "text-slate-900",
  },
  {
    key: "Chờ xác nhận",
    label: "Chờ xác nhận tham gia",
    subtext: "Cần Sales nhắc lịch",
    icon: Clock,
    iconWrapClass: "bg-amber-50 text-amber-600",
    activeClass: "border-amber-500 ring-2 ring-amber-500/15",
    countClass: "text-amber-600",
  },
  {
    key: "Đã tham gia",
    label: "Đã tham gia / Đã chấm",
    subtext: "Sẵn sàng xem hoặc chấm điểm",
    icon: CheckCircle2,
    iconWrapClass: "bg-green-50 text-green-600",
    activeClass: "border-green-600 ring-2 ring-green-600/15",
    countClass: "text-green-600",
  },
  {
    key: "Vắng mặt",
    label: "Vắng mặt cần xếp lại",
    subtext: "Cần dời sang khung giờ khác",
    icon: UserX,
    iconWrapClass: "bg-red-50 text-red-600",
    activeClass: "border-red-500 ring-2 ring-red-500/15",
    countClass: "text-red-600",
  },
];

export function TrialSummaryBar({ stats, activeStatusFilter, onSelectStatus }) {
  const handleCardClick = (cardKey) => {
    if (cardKey === "all") {
      onSelectStatus("all");
      return;
    }
    onSelectStatus(activeStatusFilter === cardKey ? "all" : cardKey);
  };

  return (
    <section aria-label="Thống kê nhanh lịch học thử và test">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {TRIAL_STAT_CARDS.map((card) => {
          const IconComponent = card.icon;
          const isSelected =
            card.key === "all"
              ? activeStatusFilter === "all"
              : activeStatusFilter === card.key;
          const countValue = stats[card.key] ?? 0;

          return (
            <button
              key={card.key}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleCardClick(card.key)}
              className={`flex w-full cursor-pointer flex-col gap-2 rounded-xl border bg-white p-4 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.98] lg:px-5 lg:py-[18px] ${
                isSelected ? card.activeClass : "border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-semibold text-slate-600">
                  {card.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg ${card.iconWrapClass}`}
                >
                  <IconComponent className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span
                  className={`text-2xl font-bold leading-tight tracking-tight tabular-nums ${card.countClass}`}
                >
                  {String(countValue).padStart(2, "0")}
                </span>
                <span className="text-[11.5px] font-medium text-slate-500">
                  {card.key !== "all" && isSelected ? "Đang lọc (bấm bỏ)" : card.subtext}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
