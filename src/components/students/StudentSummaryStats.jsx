import { Award, GraduationCap, Sparkles, Wallet } from "lucide-react";

const STAT_CARDS = [
  {
    key: "all",
    label: "Tổng học viên phụ trách",
    subtext: "Đang theo học các lớp Webapp",
    icon: GraduationCap,
    iconWrapClass: "bg-slate-100 text-slate-800",
    activeClass: "border-slate-800 ring-2 ring-slate-900/10",
    countClass: "text-slate-900",
    requiresFinance: false,
  },
  {
    key: "capstone",
    label: "Đang làm đồ án cuối khóa",
    subtext: "Giai đoạn hoàn thiện sản phẩm",
    icon: Award,
    iconWrapClass: "bg-blue-50 text-blue-600",
    activeClass: "border-blue-600 ring-2 ring-blue-600/15",
    countClass: "text-blue-600",
    requiresFinance: false,
  },
  {
    key: "tuition_due",
    label: "Cần nhắc học phí đợt 2",
    subtext: "Chờ đóng hoặc quá hạn đợt 2",
    icon: Wallet,
    iconWrapClass: "bg-orange-50 text-orange-600",
    activeClass: "border-orange-500 ring-2 ring-orange-500/15",
    countClass: "text-orange-600",
    requiresFinance: true,
  },
  {
    key: "upsell",
    label: "Cơ hội Upsell khóa nâng cao",
    subtext: "Đủ điều kiện học lên Fullstack",
    icon: Sparkles,
    iconWrapClass: "bg-green-50 text-green-600",
    activeClass: "border-green-600 ring-2 ring-green-600/15",
    countClass: "text-green-600",
    requiresFinance: true,
  },
];

export function StudentSummaryStats({
  stats,
  activeQuickFilter,
  onSelectQuickFilter,
  canViewFinance,
}) {
  const visibleCards = canViewFinance
    ? STAT_CARDS
    : STAT_CARDS.filter((card) => !card.requiresFinance);

  const handleToggle = (key) => {
    if (key === "all") {
      onSelectQuickFilter("all");
      return;
    }
    onSelectQuickFilter(activeQuickFilter === key ? "all" : key);
  };

  return (
    <section aria-label="Thống kê nhanh học viên chính thức">
      <div
        className={`grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 ${
          visibleCards.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-2"
        }`}
      >
        {visibleCards.map((card) => {
          const IconComponent = card.icon;
          const isSelected = activeQuickFilter === card.key;
          const countValue = stats[card.key] ?? 0;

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
