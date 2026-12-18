import { formatVnd } from "./mockLeadsData";

export const REPORT_PERIOD_OPTIONS = [
  {
    value: "month_12_2026",
    label: "Tháng 12/2026",
    shortLabel: "T12/2026",
    monthKeys: ["2026-12"],
    comparisonLabel: "so với T11/2026",
  },
  {
    value: "q4_2026",
    label: "Quý 4/2026 (T10 – T12)",
    shortLabel: "Quý 4/2026",
    monthKeys: ["2026-10", "2026-11", "2026-12"],
    comparisonLabel: "so với Quý 3/2026",
  },
  {
    value: "last_6_months",
    label: "6 tháng gần nhất (T07 – T12)",
    shortLabel: "6 tháng",
    monthKeys: ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"],
    comparisonLabel: "so với 6T đầu năm",
  },
];

export const REPORT_TRACK_OPTIONS = [
  { value: "all", label: "Tất cả mảng Webapp" },
  { value: "Fullstack Webapp", label: "Fullstack Webapp" },
  { value: "Frontend ReactJS", label: "Frontend ReactJS" },
  { value: "Backend Laravel/Node", label: "Backend Laravel/Node" },
];

export const TRACK_SERIES_META = [
  { key: "Fullstack Webapp", label: "Fullstack Webapp", color: "#2563EB", dotClass: "bg-[#2563EB]", badgeTone: "blue" },
  { key: "Frontend ReactJS", label: "Frontend ReactJS", color: "#06B6D4", dotClass: "bg-[#06B6D4]", badgeTone: "cyan" },
  { key: "Backend Laravel/Node", label: "Backend Laravel/Node", color: "#EC4899", dotClass: "bg-[#EC4899]", badgeTone: "pink" },
];

/**
 * Dữ liệu doanh thu thực thu, mục tiêu KPI, công nợ đợt 2 và chuyển đổi 6 tháng gần nhất (T07–T12/2026).
 * Mốc T12/2026 khớp hoàn toàn với KPI Quản lý (642 triệu / 700 triệu KPI, 45 nhập học / 168 Lead).
 */
export const MONTHLY_REVENUE_SERIES = [
  {
    key: "2026-07",
    label: "T07/26",
    fullLabel: "Tháng 07/2026",
    byTrack: {
      "Fullstack Webapp": { revenue: 218000000, kpiTarget: 240000000, enrolled: 12, leads: 58, trials: 24, pendingDebt: 24000000 },
      "Frontend ReactJS": { revenue: 132000000, kpiTarget: 150000000, enrolled: 10, leads: 44, trials: 18, pendingDebt: 14000000 },
      "Backend Laravel/Node": { revenue: 78000000, kpiTarget: 90000000, enrolled: 7, leads: 32, trials: 13, pendingDebt: 9000000 },
    },
  },
  {
    key: "2026-08",
    label: "T08/26",
    fullLabel: "Tháng 08/2026",
    byTrack: {
      "Fullstack Webapp": { revenue: 245000000, kpiTarget: 260000000, enrolled: 14, leads: 62, trials: 27, pendingDebt: 28000000 },
      "Frontend ReactJS": { revenue: 146000000, kpiTarget: 160000000, enrolled: 11, leads: 46, trials: 20, pendingDebt: 16000000 },
      "Backend Laravel/Node": { revenue: 89000000, kpiTarget: 100000000, enrolled: 8, leads: 34, trials: 15, pendingDebt: 11000000 },
    },
  },
  {
    key: "2026-09",
    label: "T09/26",
    fullLabel: "Tháng 09/2026",
    byTrack: {
      "Fullstack Webapp": { revenue: 272000000, kpiTarget: 280000000, enrolled: 15, leads: 64, trials: 28, pendingDebt: 32000000 },
      "Frontend ReactJS": { revenue: 158000000, kpiTarget: 170000000, enrolled: 12, leads: 48, trials: 21, pendingDebt: 18000000 },
      "Backend Laravel/Node": { revenue: 96000000, kpiTarget: 110000000, enrolled: 9, leads: 36, trials: 16, pendingDebt: 12000000 },
    },
  },
  {
    key: "2026-10",
    label: "T10/26",
    fullLabel: "Tháng 10/2026",
    byTrack: {
      "Fullstack Webapp": { revenue: 286000000, kpiTarget: 310000000, enrolled: 16, leads: 66, trials: 29, pendingDebt: 38000000 },
      "Frontend ReactJS": { revenue: 164000000, kpiTarget: 180000000, enrolled: 13, leads: 50, trials: 22, pendingDebt: 21000000 },
      "Backend Laravel/Node": { revenue: 98000000, kpiTarget: 110000000, enrolled: 9, leads: 35, trials: 16, pendingDebt: 14000000 },
    },
  },
  {
    key: "2026-11",
    label: "T11/26",
    fullLabel: "Tháng 11/2026",
    byTrack: {
      "Fullstack Webapp": { revenue: 304000000, kpiTarget: 330000000, enrolled: 17, leads: 70, trials: 31, pendingDebt: 44000000 },
      "Frontend ReactJS": { revenue: 168000000, kpiTarget: 190000000, enrolled: 13, leads: 52, trials: 24, pendingDebt: 25000000 },
      "Backend Laravel/Node": { revenue: 102000000, kpiTarget: 120000000, enrolled: 10, leads: 38, trials: 17, pendingDebt: 17000000 },
    },
  },
  {
    key: "2026-12",
    label: "T12/26",
    fullLabel: "Tháng 12/2026",
    byTrack: {
      "Fullstack Webapp": { revenue: 342000000, kpiTarget: 370000000, enrolled: 19, leads: 74, trials: 32, pendingDebt: 58000000 },
      "Frontend ReactJS": { revenue: 185000000, kpiTarget: 200000000, enrolled: 15, leads: 54, trials: 25, pendingDebt: 32000000 },
      "Backend Laravel/Node": { revenue: 115000000, kpiTarget: 130000000, enrolled: 11, leads: 40, trials: 18, pendingDebt: 22000000 },
    },
  },
];

/**
 * Hiệu quả 4 kênh tuyển sinh chuẩn hóa cho báo cáo T12/2026 (tổng 642tr, 45 đơn chốt, 168 Lead).
 * Có phân bổ theo từng mảng Webapp để phản ứng chính xác khi lọc.
 */
export const CHANNEL_PERFORMANCE_BASE = [
  {
    id: "fb-ads",
    name: "Facebook Ads",
    subtitle: "Quảng cáo chuyển đổi & Lead Form",
    accentHex: "#2563EB",
    barClass: "bg-[#2563EB]",
    badgeClass: "border-blue-200 bg-blue-50 text-[#2563EB]",
    byTrack: {
      "Fullstack Webapp": { revenue: 142000000, enrolled: 8, leads: 36, adSpend: 28000000 },
      "Frontend ReactJS": { revenue: 72000000, enrolled: 6, leads: 28, adSpend: 16000000 },
      "Backend Laravel/Node": { revenue: 44000000, enrolled: 4, leads: 20, adSpend: 11000000 },
    },
  },
  {
    id: "tech-workshop",
    name: "Workshop công nghệ",
    subtitle: "Hội thảo thực chiến & Code Challenge",
    accentHex: "#06B6D4",
    barClass: "bg-[#06B6D4]",
    badgeClass: "border-cyan-200 bg-cyan-50 text-[#0891B2]",
    byTrack: {
      "Fullstack Webapp": { revenue: 96000000, enrolled: 5, leads: 16, adSpend: 12000000 },
      "Frontend ReactJS": { revenue: 51000000, enrolled: 4, leads: 11, adSpend: 7000000 },
      "Backend Laravel/Node": { revenue: 35000000, enrolled: 3, leads: 9, adSpend: 5000000 },
    },
  },
  {
    id: "website",
    name: "Website",
    subtitle: "SEO Lộ trình học & Landing Page",
    accentHex: "#EC4899",
    barClass: "bg-[#EC4899]",
    badgeClass: "border-pink-200 bg-pink-50 text-[#EC4899]",
    byTrack: {
      "Fullstack Webapp": { revenue: 58000000, enrolled: 3, leads: 14, adSpend: 6000000 },
      "Frontend ReactJS": { revenue: 38000000, enrolled: 3, leads: 10, adSpend: 4000000 },
      "Backend Laravel/Node": { revenue: 24000000, enrolled: 3, leads: 8, adSpend: 3000000 },
    },
  },
  {
    id: "alumni-referral",
    name: "Cựu học viên giới thiệu",
    subtitle: "Referral từ học viên đang học & tốt nghiệp",
    accentHex: "#10B981",
    barClass: "bg-emerald-500",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    byTrack: {
      "Fullstack Webapp": { revenue: 46000000, enrolled: 3, leads: 8, adSpend: 3000000 },
      "Frontend ReactJS": { revenue: 24000000, enrolled: 2, leads: 5, adSpend: 2000000 },
      "Backend Laravel/Node": { revenue: 12000000, enrolled: 1, leads: 3, adSpend: 1000000 },
    },
  },
];

/**
 * Bảng hiệu suất đội ngũ Sales (khớp SALES_TEAM_MEMBERS trong mockTasksData.js).
 * Mốc T12/2026: Minh Tuấn 126tr/150tr (9 đơn), Lan Anh 268tr/280tr (19 đơn), Hoàng Dũng 248tr/270tr (17 đơn).
 * Tổng = 642tr / 700tr KPI, 45 đơn chốt.
 */
export const SALES_LEADERBOARD_BASE = [
  {
    id: "sales-lan-anh",
    name: "Lan Anh",
    initials: "LA",
    roleTitle: "Tư vấn viên Cao cấp • Frontend & Fullstack",
    overdueLeads: 1,
    byTrack: {
      "Fullstack Webapp": { revenue: 138000000, kpiTarget: 145000000, enrolled: 8, trialsAttended: 12 },
      "Frontend ReactJS": { revenue: 94000000, kpiTarget: 95000000, enrolled: 8, trialsAttended: 11 },
      "Backend Laravel/Node": { revenue: 36000000, kpiTarget: 40000000, enrolled: 3, trialsAttended: 5 },
    },
  },
  {
    id: "sales-hoang-dung",
    name: "Hoàng Dũng",
    initials: "HD",
    roleTitle: "Tư vấn viên Tuyển sinh • Fullstack & Backend",
    overdueLeads: 3,
    byTrack: {
      "Fullstack Webapp": { revenue: 132000000, kpiTarget: 145000000, enrolled: 7, trialsAttended: 12 },
      "Frontend ReactJS": { revenue: 52000000, kpiTarget: 60000000, enrolled: 4, trialsAttended: 7 },
      "Backend Laravel/Node": { revenue: 64000000, kpiTarget: 65000000, enrolled: 6, trialsAttended: 9 },
    },
  },
  {
    id: "sales-tuan",
    name: "Minh Tuấn",
    initials: "MT",
    roleTitle: "Tư vấn viên Tuyển sinh • Toàn mảng Webapp",
    overdueLeads: 2,
    byTrack: {
      "Fullstack Webapp": { revenue: 72000000, kpiTarget: 80000000, enrolled: 4, trialsAttended: 7 },
      "Frontend ReactJS": { revenue: 39000000, kpiTarget: 45000000, enrolled: 3, trialsAttended: 4 },
      "Backend Laravel/Node": { revenue: 15000000, kpiTarget: 25000000, enrolled: 2, trialsAttended: 3 },
    },
  },
];

const PERIOD_SCALE_FACTOR = {
  month_12_2026: 1,
  q4_2026: 2.75,
  last_6_months: 4.92,
};

function getTrackKeys(selectedTrack) {
  if (!selectedTrack || selectedTrack === "all") {
    return TRACK_SERIES_META.map((item) => item.key);
  }
  return [selectedTrack];
}

function sumTracksForMonth(monthItem, trackKeys) {
  return trackKeys.reduce(
    (acc, trackKey) => {
      const slice = monthItem.byTrack[trackKey] || {
        revenue: 0,
        kpiTarget: 0,
        enrolled: 0,
        leads: 0,
        trials: 0,
        pendingDebt: 0,
      };
      acc.revenue += slice.revenue;
      acc.kpiTarget += slice.kpiTarget;
      acc.enrolled += slice.enrolled;
      acc.leads += slice.leads;
      acc.trials += slice.trials;
      acc.pendingDebt += slice.pendingDebt;
      return acc;
    },
    { revenue: 0, kpiTarget: 0, enrolled: 0, leads: 0, trials: 0, pendingDebt: 0 }
  );
}

/**
 * Tổng hợp dữ liệu báo cáo nhất quán theo bộ lọc Kỳ báo cáo & Mảng khóa học,
 * đồng thời phản ánh biến động chốt đơn / tồn đọng thực tế trong phiên làm việc (T12/2026).
 */
export function buildReportSnapshot({
  period = "month_12_2026",
  track = "all",
  liveLeads = [],
  liveStudents = [],
  liveUsers = [],
  leadSlaHours = 48,
} = {}) {
  const periodMeta =
    REPORT_PERIOD_OPTIONS.find((item) => item.value === period) || REPORT_PERIOD_OPTIONS[0];
  const trackKeys = getTrackKeys(track);

  // Phát hiện biến động thực tế từ state trong phiên (so với mốc ban đầu của hệ thống)
  const extraEnrolledLeads = liveLeads.filter(
    (lead) =>
      lead.stage === "enrolled" &&
      (lead.enrollmentInfo?.enrolledAt || "").includes("16/12/2026") &&
      (track === "all" || lead.trackInterest === track)
  );
  const liveRevenueBonus = extraEnrolledLeads.reduce(
    (sum, lead) => sum + (Number(lead.enrollmentInfo?.tuitionPaid) || Number(lead.expectedTuition) || 0),
    0
  );
  const liveEnrolledBonus = extraEnrolledLeads.length;

  const extraInstallment2Students = liveStudents.filter(
    (stu) =>
      Number(stu.installment2CollectedAmount) > 0 &&
      (track === "all" || stu.trackInterest === track)
  );
  const liveInstallment2Bonus = extraInstallment2Students.reduce(
    (sum, stu) => sum + (Number(stu.installment2CollectedAmount) || 0),
    0
  );

  // Chuỗi 6 tháng cho biểu đồ (áp dụng biến động phiên vào T12/2026)
  const monthlySeries = MONTHLY_REVENUE_SERIES.map((month) => {
    const isDec = month.key === "2026-12";
    const fullstack = month.byTrack["Fullstack Webapp"].revenue +
      (isDec
        ? extraEnrolledLeads
            .filter((l) => l.trackInterest === "Fullstack Webapp")
            .reduce((s, l) => s + (Number(l.enrollmentInfo?.tuitionPaid) || 0), 0) +
          extraInstallment2Students
            .filter((stu) => stu.trackInterest === "Fullstack Webapp")
            .reduce((s, stu) => s + (Number(stu.installment2CollectedAmount) || 0), 0)
        : 0);
    const frontend = month.byTrack["Frontend ReactJS"].revenue +
      (isDec
        ? extraEnrolledLeads
            .filter((l) => l.trackInterest === "Frontend ReactJS")
            .reduce((s, l) => s + (Number(l.enrollmentInfo?.tuitionPaid) || 0), 0) +
          extraInstallment2Students
            .filter((stu) => stu.trackInterest === "Frontend ReactJS")
            .reduce((s, stu) => s + (Number(stu.installment2CollectedAmount) || 0), 0)
        : 0);
    const backend = month.byTrack["Backend Laravel/Node"].revenue +
      (isDec
        ? extraEnrolledLeads
            .filter((l) => l.trackInterest === "Backend Laravel/Node")
            .reduce((s, l) => s + (Number(l.enrollmentInfo?.tuitionPaid) || 0), 0) +
          extraInstallment2Students
            .filter((stu) => stu.trackInterest === "Backend Laravel/Node")
            .reduce((s, stu) => s + (Number(stu.installment2CollectedAmount) || 0), 0)
        : 0);

    const trackTotals = sumTracksForMonth(month, trackKeys);
    const totalRevenue =
      trackTotals.revenue + (isDec ? liveRevenueBonus + liveInstallment2Bonus : 0);
    const totalTarget = trackTotals.kpiTarget;
    const attainmentPct = totalTarget > 0 ? Math.round((totalRevenue / totalTarget) * 1000) / 10 : 0;

    return {
      key: month.key,
      label: month.label,
      fullLabel: month.fullLabel,
      isSelectedPeriod: periodMeta.monthKeys.includes(month.key),
      isCurrentMonth: isDec,
      totalRevenue,
      kpiTarget: totalTarget,
      attainmentPct,
      enrolled: trackTotals.enrolled + (isDec ? liveEnrolledBonus : 0),
      leads: trackTotals.leads,
      pendingDebt: Math.max(0, trackTotals.pendingDebt - (isDec ? liveInstallment2Bonus : 0)),
      tracks: {
        "Fullstack Webapp": track === "all" || track === "Fullstack Webapp" ? fullstack : 0,
        "Frontend ReactJS": track === "all" || track === "Frontend ReactJS" ? frontend : 0,
        "Backend Laravel/Node": track === "all" || track === "Backend Laravel/Node" ? backend : 0,
      },
    };
  });

  // KPI tổng hợp cho kỳ đang chọn
  const selectedMonths = monthlySeries.filter((item) => item.isSelectedPeriod);
  const totalRevenue = selectedMonths.reduce((sum, item) => sum + item.totalRevenue, 0);
  const totalTarget = selectedMonths.reduce((sum, item) => sum + item.kpiTarget, 0);
  const totalEnrolled = selectedMonths.reduce((sum, item) => sum + item.enrolled, 0);
  const totalLeads = selectedMonths.reduce((sum, item) => sum + item.leads, 0);

  // Công nợ đợt 2 chờ thu (tính trên kỳ T12 + cập nhật khi có học viên mới trả góp 2 đợt)
  const decBasePendingDebt = selectedMonths[selectedMonths.length - 1]?.pendingDebt || 0;
  const liveSplitStudents = liveStudents.filter(
    (stu) =>
      stu.tuitionStatus !== "Đã hoàn tất" &&
      (track === "all" || stu.trackInterest === track)
  );
  const liveInstallmentContracts = Math.max(8, liveSplitStudents.length + (track === "all" ? 5 : 2));
  const overdueContractsCount = liveStudents.filter(
    (stu) => stu.tuitionStatus === "Quá hạn đợt 2" && (track === "all" || stu.trackInterest === track)
  ).length;
  const pendingDebtAmount =
    period === "month_12_2026"
      ? decBasePendingDebt
      : Math.round(decBasePendingDebt * (period === "q4_2026" ? 1.35 : 1.55));

  const kpiAchievementPct =
    totalTarget > 0 ? Number(((totalRevenue / totalTarget) * 100).toFixed(1)) : 0;
  const funnelConversionPct =
    totalLeads > 0 ? Number(((totalEnrolled / totalLeads) * 100).toFixed(1)) : 0;
  const averageOrderValue = totalEnrolled > 0 ? Math.round(totalRevenue / totalEnrolled) : 0;

  const revenueGrowthPct =
    period === "month_12_2026" ? 11.8 : period === "q4_2026" ? 14.6 : 18.2;

  const kpis = {
    totalRevenue,
    totalTarget,
    kpiAchievementPct,
    revenueGrowthPct,
    comparisonLabel: periodMeta.comparisonLabel,
    pendingDebtAmount,
    pendingInstallmentCount: liveInstallmentContracts,
    overdueInstallmentCount: overdueContractsCount,
    funnelConversionPct,
    totalEnrolled,
    totalLeads,
    averageOrderValue,
  };

  // Kênh tuyển sinh
  const periodFactor = PERIOD_SCALE_FACTOR[period] || 1;
  const rawChannels = CHANNEL_PERFORMANCE_BASE.map((channel) => {
    const totals = trackKeys.reduce(
      (acc, key) => {
        const slice = channel.byTrack[key] || { revenue: 0, enrolled: 0, leads: 0, adSpend: 0 };
        acc.revenue += slice.revenue;
        acc.enrolled += slice.enrolled;
        acc.leads += slice.leads;
        acc.adSpend += slice.adSpend;
        return acc;
      },
      { revenue: 0, enrolled: 0, leads: 0, adSpend: 0 }
    );

    const scaledRevenue =
      Math.round(totals.revenue * periodFactor) +
      (channel.id === "fb-ads" ? liveRevenueBonus + liveInstallment2Bonus : 0);
    const scaledEnrolled = Math.round(totals.enrolled * periodFactor) + (channel.id === "fb-ads" ? liveEnrolledBonus : 0);
    const scaledLeads = Math.round(totals.leads * periodFactor);
    const scaledAdSpend = Math.round(totals.adSpend * periodFactor);
    const opsCost = Math.round(scaledRevenue * 0.28);
    const totalChannelCost = scaledAdSpend + opsCost;
    const cac = scaledEnrolled > 0 ? Math.round(totalChannelCost / scaledEnrolled) : 0;
    const grossProfit = scaledRevenue - totalChannelCost;
    const grossMarginPct =
      scaledRevenue > 0 ? Number(((grossProfit / scaledRevenue) * 100).toFixed(1)) : 0;
    const conversionRate =
      scaledLeads > 0 ? Number(((scaledEnrolled / scaledLeads) * 100).toFixed(1)) : 0;
    const roiRatio =
      scaledAdSpend > 0 ? Number((scaledRevenue / scaledAdSpend).toFixed(1)) : 0;

    return {
      id: channel.id,
      name: channel.name,
      subtitle: channel.subtitle,
      accentHex: channel.accentHex,
      barClass: channel.barClass,
      badgeClass: channel.badgeClass,
      revenue: scaledRevenue,
      enrolled: scaledEnrolled,
      leads: scaledLeads,
      adSpend: scaledAdSpend,
      opsCost,
      totalChannelCost,
      cac,
      grossProfit,
      grossMarginPct,
      conversionRate,
      roiRatio,
    };
  });

  const channelRevenueSum = rawChannels.reduce((sum, item) => sum + item.revenue, 0);
  const channels = rawChannels.map((item) => ({
    ...item,
    revenueSharePct:
      channelRevenueSum > 0
        ? Number(((item.revenue / channelRevenueSum) * 100).toFixed(1))
        : 0,
  }));

  const totalAdSpend = channels.reduce((sum, c) => sum + c.adSpend, 0);
  const totalOpsCost = channels.reduce((sum, c) => sum + c.opsCost, 0);
  const totalAcquisitionCost = totalAdSpend + totalOpsCost;
  const totalChannelEnrolled = channels.reduce((sum, c) => sum + c.enrolled, 0);
  const blendedCac =
    totalChannelEnrolled > 0 ? Math.round(totalAcquisitionCost / totalChannelEnrolled) : 0;
  const grossProfit = totalRevenue - totalAcquisitionCost;
  const grossMarginPct =
    totalRevenue > 0 ? Number(((grossProfit / totalRevenue) * 100).toFixed(1)) : 0;

  const internalFinance = {
    totalAdSpend,
    totalOpsCost,
    totalAcquisitionCost,
    blendedCac,
    grossProfit,
    grossMarginPct,
  };

  // Bảng xếp hạng Sales (đồng bộ tên, trạng thái khóa và KPI từ users)
  const salesUsersByCrmId = new Map();
  (liveUsers || [])
    .filter((u) => u.roleKey === "sales")
    .forEach((u) => {
      salesUsersByCrmId.set(u.crmAssigneeId || u.id, u);
    });

  const baseLeaderboard = SALES_LEADERBOARD_BASE.map((rep) => {
    const syncedUser = salesUsersByCrmId.get(rep.id);
    const totals = trackKeys.reduce(
      (acc, key) => {
        const slice = rep.byTrack[key] || {
          revenue: 0,
          kpiTarget: 0,
          enrolled: 0,
          trialsAttended: 0,
        };
        acc.revenue += slice.revenue;
        acc.kpiTarget += slice.kpiTarget;
        acc.enrolled += slice.enrolled;
        acc.trialsAttended += slice.trialsAttended;
        return acc;
      },
      { revenue: 0, kpiTarget: 0, enrolled: 0, trialsAttended: 0 }
    );

    const repExtraEnrolled = extraEnrolledLeads.filter((l) => l.assigneeId === rep.id);
    const repRevenueBonus = repExtraEnrolled.reduce(
      (sum, l) => sum + (Number(l.enrollmentInfo?.tuitionPaid) || Number(l.expectedTuition) || 0),
      0
    );
    const repInstallment2Bonus = extraInstallment2Students
      .filter((stu) => stu.assigneeId === rep.id)
      .reduce((sum, stu) => sum + (Number(stu.installment2CollectedAmount) || 0), 0);

    const liveOverdueForRep = liveLeads.filter(
      (l) =>
        l.assigneeId === rep.id &&
        l.hoursSinceLastContact >= leadSlaHours &&
        l.stage !== "enrolled" &&
        l.stage !== "lost" &&
        (track === "all" || l.trackInterest === track)
    ).length;

    const scaledRevenue =
      Math.round(totals.revenue * periodFactor) + repRevenueBonus + repInstallment2Bonus;
    const baseUserMonthlyTarget =
      track === "all" && syncedUser && Number(syncedUser.monthlyKpiTarget) > 0
        ? Number(syncedUser.monthlyKpiTarget)
        : totals.kpiTarget;
    const scaledTarget = Math.round(baseUserMonthlyTarget * periodFactor);
    const scaledEnrolled = Math.round(totals.enrolled * periodFactor) + repExtraEnrolled.length;
    const scaledTrials = Math.round(totals.trialsAttended * periodFactor) + repExtraEnrolled.length;
    const kpiPct =
      scaledTarget > 0 ? Number(((scaledRevenue / scaledTarget) * 100).toFixed(1)) : 0;
    const trialToEnrollPct =
      scaledTrials > 0 ? Number(((scaledEnrolled / scaledTrials) * 100).toFixed(1)) : 0;
    const avgDealValue = scaledEnrolled > 0 ? Math.round(scaledRevenue / scaledEnrolled) : 0;
    const displayName = syncedUser?.fullName || rep.name;
    const nameParts = displayName.trim().split(/\s+/);
    const initials =
      nameParts.length >= 2
        ? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase()
        : displayName.slice(0, 2).toUpperCase();

    return {
      id: rep.id,
      name: displayName,
      initials,
      roleTitle: syncedUser
        ? `${syncedUser.team || rep.roleTitle} • ${syncedUser.campus}`
        : rep.roleTitle,
      status: syncedUser?.status || "active",
      revenue: scaledRevenue,
      kpiTarget: scaledTarget,
      kpiPct,
      enrolledCount: scaledEnrolled,
      trialsAttended: scaledTrials,
      trialToEnrollPct,
      avgDealValue,
      overdueCount: Math.max(rep.overdueLeads, liveOverdueForRep),
    };
  });

  // Bổ sung nhân sự Sales mới được Admin thêm trong phiên
  const extraSalesRows = (liveUsers || [])
    .filter(
      (u) =>
        u.roleKey === "sales" &&
        !SALES_LEADERBOARD_BASE.some((base) => base.id === (u.crmAssigneeId || u.id))
    )
    .map((u) => {
      const target = Math.round((Number(u.monthlyKpiTarget) || 140000000) * periodFactor);
      const nameParts = u.fullName.trim().split(/\s+/);
      const initials =
        nameParts.length >= 2
          ? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase()
          : u.fullName.slice(0, 2).toUpperCase();
      return {
        id: u.crmAssigneeId || u.id,
        name: u.fullName,
        initials,
        roleTitle: `${u.team || "Tư vấn viên"} • ${u.campus}`,
        status: u.status || "active",
        revenue: 0,
        kpiTarget: target,
        kpiPct: 0,
        enrolledCount: 0,
        trialsAttended: 0,
        trialToEnrollPct: 0,
        avgDealValue: 0,
        overdueCount: 0,
      };
    });

  const salesLeaderboard = [...baseLeaderboard, ...extraSalesRows];

  return {
    periodMeta,
    track,
    kpis,
    internalFinance,
    monthlySeries,
    channels,
    salesLeaderboard,
  };
}

export function formatShortMillion(amount) {
  if (!amount) return "0";
  if (amount >= 1000000000) {
    return `${(amount / 1000000000).toFixed(2).replace(/\.00$/, "")} tỷ`;
  }
  return `${Math.round(amount / 1000000)} tr`;
}

export function exportReportCsv({ snapshot, periodLabel, trackLabel }) {
  const rows = [
    ["BÁO CÁO DOANH THU & HIỆU QUẢ TUYỂN SINH — EDUCRM"],
    ["Kỳ báo cáo", periodLabel, "Mảng khóa học", trackLabel],
    [],
    ["CHỈ SỐ TỔNG QUAN", "GIÁ TRỊ"],
    ["Doanh thu thực thu", formatVnd(snapshot.kpis.totalRevenue)],
    ["Mục tiêu KPI", formatVnd(snapshot.kpis.totalTarget)],
    ["Tỷ lệ đạt KPI (%)", `${snapshot.kpis.kpiAchievementPct}%`],
    ["Công nợ đợt 2 chờ thu", formatVnd(snapshot.kpis.pendingDebtAmount)],
    ["Tỷ lệ chuyển đổi toàn phễu (%)", `${snapshot.kpis.funnelConversionPct}% (${snapshot.kpis.totalEnrolled}/${snapshot.kpis.totalLeads})`],
    ["Giá trị trung bình/học viên", formatVnd(snapshot.kpis.averageOrderValue)],
    [],
    ["HIỆU QUẢ KÊNH TUYỂN SINH", "DOANH THU", "TỶ TRỌNG", "SỐ ĐƠN", "TỔNG LEAD", "CHUYỂN ĐỔI"],
    ...snapshot.channels.map((c) => [
      c.name,
      formatVnd(c.revenue),
      `${c.revenueSharePct}%`,
      c.enrolled,
      c.leads,
      `${c.conversionRate}%`,
    ]),
    [],
    ["BẢNG XẾP HẠNG SALES", "DOANH THU", "MỤC TIÊU KPI", "% ĐẠT KPI", "SỐ ĐƠN", "THỬ -> NHẬP HỌC", "TỒN ĐỌNG (>48H)"],
    ...snapshot.salesLeaderboard.map((rep) => [
      rep.name,
      formatVnd(rep.revenue),
      formatVnd(rep.kpiTarget),
      `${rep.kpiPct}%`,
      rep.enrolledCount,
      `${rep.trialToEnrollPct}%`,
      rep.overdueCount,
    ]),
  ];

  const csvContent =
    "\uFEFF" +
    rows
      .map((row) =>
        row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")
      )
      .join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `EduCRM-BaoCao-${snapshot.periodMeta.value}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
