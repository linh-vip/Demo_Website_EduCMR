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
    iconWrapClass: "bg-blue-50 text-blue-600",
    activeClass: "border-blue-600 ring-2 ring-blue-600/15",
    countClass: "text-blue-600",
  },
  {
    key: "upcoming",
    label: "Sắp tới",
    subtext: "Lịch hẹn các ngày kế tiếp",
    icon: CalendarClock,
    iconWrapClass: "bg-sky-50 text-sky-600",
    activeClass: "border-sky-600 ring-2 ring-sky-600/15",
    countClass: "text-sky-600",
  },
  {
    key: "done",
    label: "Đã hoàn thành",
    subtext: "Đã cập nhật kết quả",
    icon: CheckCircle2,
    iconWrapClass: "bg-green-50 text-green-600",
    activeClass: "border-green-600 ring-2 ring-green-600/15",
    countClass: "text-green-600",
  },
];

export function TaskSummaryBar({ counts, selectedBucket, onSelectBucket }) {
  const handleToggle = (bucketKey) => {
    onSelectBucket(selectedBucket === bucketKey ? "all" : bucketKey);
  };

  return (
    <section aria-label="Thống kê trạng thái lịch nhắc">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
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
