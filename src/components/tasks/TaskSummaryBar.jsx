import { AlertTriangle, CalendarClock, CheckCircle2, Clock } from "lucide-react";

const SUMMARY_CARDS = [
  {
    key: "overdue",
    label: "Quá hạn",
    subtext: "Cần xử lý ưu tiên ngay",
    icon: AlertTriangle,
    iconWrapClass: "bg-red-50 text-red-600",
    activeClass: "border-red-500 ring-2 ring-red-500/15",
    countClass: "text-red-600",
  },
  {
    key: "today",
    label: "Hôm nay",
    subtext: "Lịch hẹn trong ngày 16/12",
    icon: Clock,
    iconWrapClass: "bg-blue-50 text-[#2563EB]",
    activeClass: "border-[#2563EB] ring-2 ring-[#2563EB]/15",
    countClass: "text-[#2563EB]",
  },
  {
    key: "upcoming",
    label: "Sắp tới",
    subtext: "Lịch hẹn các ngày kế tiếp",
    icon: CalendarClock,
    iconWrapClass: "bg-cyan-50 text-[#0891B2]",
    activeClass: "border-[#06B6D4] ring-2 ring-[#06B6D4]/20",
    countClass: "text-[#0891B2]",
  },
  {
    key: "done",
    label: "Đã hoàn thành",
    subtext: "Đã cập nhật kết quả",
    icon: CheckCircle2,
    iconWrapClass: "bg-emerald-50 text-emerald-600",
    activeClass: "border-emerald-600 ring-2 ring-emerald-600/15",
    countClass: "text-emerald-600",
  },
];

export function TaskSummaryBar({ counts, selectedBucket, onSelectBucket }) {
  const handleToggle = (bucketKey) => {
    onSelectBucket(selectedBucket === bucketKey ? "all" : bucketKey);
  };

  return (
    <section aria-label="Thống kê trạng thái lịch nhắc">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SUMMARY_CARDS.map((card) => {
          const IconComponent = card.icon;
          const isSelected = selectedBucket === card.key;
          const countValue = counts[card.key] ?? 0;

          return (
            <button
              key={card.key}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleToggle(card.key)}
              className={`flex w-full cursor-pointer flex-col gap-2 rounded-xl border bg-white p-5 text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.98] ${
                isSelected ? card.activeClass : "border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600">
                  {card.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${card.iconWrapClass}`}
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
                <span className="text-xs font-medium text-slate-500">
                  {isSelected ? "Đang lọc (bấm để bỏ)" : card.subtext}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
