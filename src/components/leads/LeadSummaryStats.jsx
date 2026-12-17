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
    iconWrapClass: "bg-amber-50 text-amber-600",
    activeClass: "border-amber-500 ring-2 ring-amber-500/15",
    countClass: "text-amber-600",
  },
  {
    key: "Đang tư vấn lộ trình",
    label: "Đang tư vấn lộ trình",
    subtext: "Đã kết nối & gửi đề cương",
    icon: MessageSquareText,
    iconWrapClass: "bg-blue-50 text-[#2563EB]",
    activeClass: "border-[#2563EB] ring-2 ring-[#2563EB]/15",
    countClass: "text-[#2563EB]",
  },
  {
    key: "Đã hẹn học thử / Test",
    label: "Đã hẹn học thử/test",
    subtext: "Chờ tham gia học thử hoặc Test",
    icon: CalendarCheck2,
    iconWrapClass: "bg-cyan-50 text-[#0891B2]",
    activeClass: "border-[#06B6D4] ring-2 ring-[#06B6D4]/20",
    countClass: "text-[#0891B2]",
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                  {String(value).padStart(2, "0")}
                </span>
                <span className="text-xs font-medium text-slate-500">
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
