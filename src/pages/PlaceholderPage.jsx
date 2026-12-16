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
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600"
          >
            <IconComponent className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold tracking-tight text-slate-900">
                {title}
              </h2>
              <span className="font-mono-num rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                {routePath}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {navConfig?.description ||
                "Mô-đun đang ở trạng thái khung chờ, sẵn sàng mở rộng trên cùng MainLayout và phân quyền RBAC."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {canCreateLead && (
            <button
              type="button"
              onClick={openAddLeadModal}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97]"
            >
              <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Thêm Lead mới</span>
            </button>
          )}
          <Link
            to="/dashboard"
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-semibold text-slate-900 no-underline transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Về Tổng quan KPI</span>
          </Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <ShieldCheck className="h-4 w-4 text-blue-600" strokeWidth={1.75} aria-hidden="true" />
            <span>Vai trò đang truy cập</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-slate-900">
            {activeRoleData.userName} ({activeRoleData.roleLabel})
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="text-xs font-semibold text-slate-500">
            Tác vụ Follow-up đang chờ
          </div>
          <p className="mt-1.5 text-sm font-bold text-slate-900 tabular-nums">
            {pendingTasksCount} công việc chưa hoàn thành
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="text-xs font-semibold text-slate-500">
            Trạng thái kiến trúc
          </div>
          <p className="mt-1.5 text-sm font-semibold text-slate-700">
            Khung trang chờ đã kết nối RBAC &amp; Context
          </p>
        </div>
      </div>
    </section>
  );
}
