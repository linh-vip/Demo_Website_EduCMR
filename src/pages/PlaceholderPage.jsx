import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CheckSquare,
  Filter,
  GraduationCap,
  Layers,
  Plus,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useRole } from "../context/RoleContext";
import { NAV_ITEMS } from "../data/mockDashboardData";

const ICON_MAP = {
  CheckSquare,
  Users,
  Filter,
  CalendarCheck2,
  GraduationCap,
  BookOpen,
  BarChart3,
  Settings,
};

export function PlaceholderPage({ routePath }) {
  const { activeRoleData, pendingTasksCount, openAddLeadModal, canAccess } = useRole();

  const navConfig = NAV_ITEMS.find((item) => item.path === routePath);
  const title = navConfig
    ? activeRoleData.navLabels?.[navConfig.id] || navConfig.defaultLabel
    : "Trang chức năng";
  const IconComponent = (navConfig && ICON_MAP[navConfig.icon]) || Layers;

  const canCreateLead = canAccess(["sales", "manager", "admin"]);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]"
          >
            <IconComponent className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                {title}
              </h2>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {navConfig?.description ||
                "Phân hệ quản trị và báo cáo vận hành tổng hợp của hệ thống EduCRM."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {canCreateLead && (
            <button
              type="button"
              onClick={openAddLeadModal}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
            >
              <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Thêm Lead mới</span>
            </button>
          )}
          <Link
            to="/dashboard"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 no-underline transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Về Tổng quan KPI</span>
          </Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <ShieldCheck className="h-4 w-4 text-[#2563EB]" strokeWidth={1.75} aria-hidden="true" />
            <span>Vai trò đang truy cập</span>
          </div>
          <p className="mt-1.5 text-sm font-semibold text-slate-900">
            {activeRoleData.userName} ({activeRoleData.roleLabel})
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="text-xs font-medium text-slate-500">
            Tác vụ Follow-up đang chờ
          </div>
          <p className="mt-1.5 text-sm font-semibold text-slate-900 tabular-nums">
            {pendingTasksCount} công việc chưa hoàn thành
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="text-xs font-medium text-slate-500">
            Trạng thái hệ thống
          </div>
          <p className="mt-1.5 text-sm font-semibold text-slate-700">
            Dữ liệu đã sẵn sàng theo phân quyền
          </p>
        </div>
      </div>
    </section>
  );
}
