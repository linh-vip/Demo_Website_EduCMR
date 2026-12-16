import { CalendarCheck2, MessageSquareText, PhoneCall, Users } from "lucide-react";

const STAT_CARDS = [
  {
    key: "all",
    label: "Tổng Lead phụ trách",
    subtext: "Toàn bộ hồ sơ đang quản lý",
    icon: Users,
    iconWrapClass: "bg-slate-100 text-slate-800",
    activeClass: "border-slate-800 ring-2 ring-slate-900/10",
    countClass: "text-slate-900",
  },
  {
    key: "Mới - Chưa gọi",
    label: "Mới chưa gọi lần 1",
    subtext: "Cần liên hệ sớm theo SLA",
    icon: PhoneCall,
    iconWrapClass: "bg-orange-50 text-orange-600",
    activeClass: "border-orange-500 ring-2 ring-orange-500/15",
    countClass: "text-orange-600",
  },
  {
    key: "Đang tư vấn lộ trình",
    label: "Đang tư vấn lộ trình",
    subtext: "Đã kết nối & gửi đề cương",
    icon: MessageSquareText,
    iconWrapClass: "bg-blue-50 text-blue-600",
    activeClass: "border-blue-600 ring-2 ring-blue-600/15",
    countClass: "text-blue-600",
  },
  {
    key: "Đã hẹn học thử / Test",
    label: "Đã hẹn học thử/test",
    subtext: "Chờ tham gia học thử hoặc Test",
    icon: CalendarCheck2,
    iconWrapClass: "bg-sky-50 text-sky-600",
    activeClass: "border-sky-600 ring-2 ring-sky-600/15",
    countClass: "text-sky-600",
  },
];

export function LeadSummaryStats({ stats, activeStatusFilter, onSelectStatus }) {
  const handleCardClick = (cardKey) => {
    if (cardKey === "all") {
      onSelectStatus("all");
      return;
    }
    onSelectStatus(activeStatusFilter === cardKey ? "all" : cardKey);
  };

  return (
    <section aria-label="Thống kê nhanh học viên tiềm năng">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {STAT_CARDS.map((card) => {
          const IconComponent = card.icon;
          const isSelected =
            card.key === "all"
              ? activeStatusFilter === "all"
              : activeStatusFilter === card.key;
          const value = stats[card.key] ?? 0;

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
                  {String(value).padStart(2, "0")}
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
