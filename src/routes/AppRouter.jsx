import { useEffect, useRef } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useRole } from "../context/RoleContext";
import { NAV_ITEMS } from "../data/mockDashboardData";
import { MainLayout } from "../layouts/MainLayout";
import { DashboardPage } from "../pages/DashboardPage";
import { PlaceholderPage } from "../pages/PlaceholderPage";

function ProtectedRoute({ allowedRoles, routeLabel, children }) {
  const { canAccess, activeRoleData, showToast } = useRole();
  const allowed = canAccess(allowedRoles);
  const notifiedKeyRef = useRef("");

  useEffect(() => {
    const key = `${activeRoleData.roleKey}:${routeLabel}`;
    if (!allowed && notifiedKeyRef.current !== key) {
      notifiedKeyRef.current = key;
      showToast(
        "Truy cập bị giới hạn bởi phân quyền RBAC",
        `Vai trò ${activeRoleData.roleLabel} không có quyền mở mục "${routeLabel}".`,
        "info"
      );
    } else if (allowed) {
      notifiedKeyRef.current = "";
    }
  }, [allowed, activeRoleData.roleKey, activeRoleData.roleLabel, routeLabel, showToast]);

  if (!allowed) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export function AppRouter() {
  const placeholderRoutes = NAV_ITEMS.filter((item) => item.path !== "/dashboard");

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />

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
