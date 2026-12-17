import { useEffect, useRef } from "react";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import { useRole } from "../context/RoleContext";
import { NAV_ITEMS } from "../data/mockDashboardData";
import { MainLayout } from "../layouts/MainLayout";
import { CoursesClassesPage } from "../pages/CoursesClassesPage";
import { DashboardPage } from "../pages/DashboardPage";
import { LeadsPage } from "../pages/LeadsPage";
import { PipelinePage } from "../pages/PipelinePage";
import { PlaceholderPage } from "../pages/PlaceholderPage";
import { ProfilePage } from "../pages/ProfilePage";
import { ReportsPage } from "../pages/ReportsPage";
import { SettingsPage } from "../pages/SettingsPage";
import { StudentDetailPage } from "../pages/StudentDetailPage";
import { StudentsPage } from "../pages/StudentsPage";
import { TasksPage } from "../pages/TasksPage";
import { TrialAssessmentsPage } from "../pages/TrialAssessmentsPage";

const ROLE_READABLE_NAMES = {
  sales: "Tư vấn viên",
  manager: "Trưởng phòng Tuyển sinh",
  mentor: "Giảng viên",
  admin: "Quản trị viên",
};

function AccessDenied403({ routeLabel, allowedRoles }) {
  const { activeRoleData } = useRole();
  const isAdminOnly = allowedRoles.length === 1 && allowedRoles[0] === "admin";
  const readableAllowed = allowedRoles
    .map((roleKey) => ROLE_READABLE_NAMES[roleKey] || roleKey)
    .join(", ");

  return (
    <section
      aria-label="Từ chối truy cập"
      className="mx-auto my-8 w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm"
    >
      <div
        aria-hidden="true"
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-pink-200 bg-pink-50 text-[#EC4899]"
      >
        <ShieldAlert className="h-6 w-6" strokeWidth={2} />
      </div>

      <div className="mt-4 inline-flex items-center rounded-full border border-pink-200 bg-pink-50 px-3 py-0.5 text-xs font-semibold text-[#EC4899] tabular-nums">
        {isAdminOnly
          ? "403 – Khu vực chỉ dành cho Quản trị viên hệ thống"
          : "403 – Không có quyền truy cập"}
      </div>

      <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
        {isAdminOnly
          ? "Bạn không có quyền truy cập Cài đặt hệ thống"
          : `Bạn không có quyền mở mục "${routeLabel}"`}
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Tài khoản đang đăng nhập là{" "}
        <span className="font-semibold text-slate-900">
          {activeRoleData.userName} ({activeRoleData.roleLabel})
        </span>
        . Chức năng này chỉ dành cho vai trò:{" "}
        <span className="font-semibold text-slate-800">{readableAllowed}</span>.
      </p>

      <div className="mt-6 flex justify-center">
        <Link
          to="/dashboard"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 text-sm font-medium text-white no-underline shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Quay về Tổng quan</span>
        </Link>
      </div>
    </section>
  );
}

function ProtectedRoute({ allowedRoles, routeLabel, showForbidden = false, children }) {
  const { canAccess, activeRoleData, showToast } = useRole();
  const allowed = canAccess(allowedRoles);
  const notifiedKeyRef = useRef("");

  useEffect(() => {
    const key = `${activeRoleData.roleKey}:${routeLabel}`;
    if (!allowed && notifiedKeyRef.current !== key) {
      notifiedKeyRef.current = key;
      showToast(
        "Giới hạn quyền truy cập",
        `Vai trò ${activeRoleData.roleLabel} không có quyền mở mục "${routeLabel}".`,
        "info"
      );
    } else if (allowed) {
      notifiedKeyRef.current = "";
    }
  }, [allowed, activeRoleData.roleKey, activeRoleData.roleLabel, routeLabel, showToast]);

  if (!allowed) {
    if (showForbidden) {
      return <AccessDenied403 routeLabel={routeLabel} allowedRoles={allowedRoles} />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export function AppRouter() {
  const placeholderRoutes = NAV_ITEMS.filter(
    (item) =>
      item.path !== "/dashboard" &&
      item.path !== "/tasks" &&
      item.path !== "/leads" &&
      item.path !== "/pipeline" &&
      item.path !== "/trial-assessments" &&
      item.path !== "/students" &&
      item.path !== "/courses-classes" &&
      item.path !== "/reports" &&
      item.path !== "/settings"
  );
  const tasksRoute = NAV_ITEMS.find((item) => item.path === "/tasks");
  const leadsRoute = NAV_ITEMS.find((item) => item.path === "/leads");
  const pipelineRoute = NAV_ITEMS.find((item) => item.path === "/pipeline");
  const trialsRoute = NAV_ITEMS.find((item) => item.path === "/trial-assessments");
  const studentsRoute = NAV_ITEMS.find((item) => item.path === "/students");
  const coursesRoute = NAV_ITEMS.find((item) => item.path === "/courses-classes");
  const reportsRoute = NAV_ITEMS.find((item) => item.path === "/reports");

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />

          <Route
            path="/tasks"
            element={
              <ProtectedRoute
                allowedRoles={tasksRoute?.allowedRoles || ["sales", "manager", "admin", "mentor"]}
                routeLabel={tasksRoute?.defaultLabel || "Lịch nhắc việc"}
              >
                <TasksPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/leads"
            element={
              <ProtectedRoute
                allowedRoles={leadsRoute?.allowedRoles || ["sales", "manager", "admin"]}
                routeLabel={leadsRoute?.defaultLabel || "Học viên tiềm năng"}
                showForbidden
              >
                <LeadsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/leads/:id"
            element={
              <ProtectedRoute
                allowedRoles={leadsRoute?.allowedRoles || ["sales", "manager", "admin"]}
                routeLabel={leadsRoute?.defaultLabel || "Học viên tiềm năng"}
                showForbidden
              >
                <LeadsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/pipeline"
            element={
              <ProtectedRoute
                allowedRoles={pipelineRoute?.allowedRoles || ["sales", "manager", "admin"]}
                routeLabel={pipelineRoute?.defaultLabel || "Phễu tuyển sinh"}
                showForbidden
              >
                <PipelinePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/trial-assessments"
            element={
              <ProtectedRoute
                allowedRoles={
                  trialsRoute?.allowedRoles || ["sales", "manager", "admin", "mentor"]
                }
                routeLabel={trialsRoute?.defaultLabel || "Học thử & Test"}
              >
                <TrialAssessmentsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/students"
            element={
              <ProtectedRoute
                allowedRoles={
                  studentsRoute?.allowedRoles || ["sales", "manager", "admin", "mentor"]
                }
                routeLabel={studentsRoute?.defaultLabel || "Học viên chính thức"}
              >
                <StudentsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/students/:id"
            element={
              <ProtectedRoute
                allowedRoles={
                  studentsRoute?.allowedRoles || ["sales", "manager", "admin", "mentor"]
                }
                routeLabel={studentsRoute?.defaultLabel || "Học viên chính thức"}
              >
                <StudentDetailPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/courses-classes"
            element={
              <ProtectedRoute
                allowedRoles={
                  coursesRoute?.allowedRoles || ["sales", "manager", "admin", "mentor"]
                }
                routeLabel={coursesRoute?.defaultLabel || "Khóa học & Lớp học"}
              >
                <CoursesClassesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reports"
            element={
              <ProtectedRoute
                allowedRoles={reportsRoute?.allowedRoles || ["manager", "admin"]}
                routeLabel={reportsRoute?.defaultLabel || "Báo cáo doanh thu"}
                showForbidden
              >
                <ReportsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute
                allowedRoles={["admin"]}
                routeLabel="Cài đặt hệ thống"
                showForbidden
              >
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute
                allowedRoles={["sales", "manager", "mentor", "admin"]}
                routeLabel="Hồ sơ cá nhân"
              >
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {placeholderRoutes.map((route) => (
            <Route
              key={route.id}
              path={route.path}
              element={
                <ProtectedRoute
                  allowedRoles={route.allowedRoles}
                  routeLabel={route.defaultLabel}
                >
                  <PlaceholderPage routePath={route.path} />
                </ProtectedRoute>
              }
            />
          ))}

          <Route path="/courses" element={<Navigate to="/courses-classes" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
