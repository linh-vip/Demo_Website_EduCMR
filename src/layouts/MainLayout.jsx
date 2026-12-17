import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useRole } from "../context/RoleContext";
import { Sidebar } from "../components/navigation/Sidebar";
import { TopHeader } from "../components/navigation/TopHeader";
import { AddLeadModal } from "../components/common/AddLeadModal";
import { ToastNotification } from "../components/common/ToastNotification";

export function MainLayout() {
  const { pathname } = useLocation();
  const { setSearchQuery } = useRole();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const prevModuleRef = useRef(`/${pathname.split("/")[1] || "dashboard"}`);

  useEffect(() => {
    const currentModule = `/${pathname.split("/")[1] || "dashboard"}`;
    if (prevModuleRef.current !== currentModule) {
      prevModuleRef.current = currentModule;
      setSearchQuery("");
    }
  }, [pathname, setSearchQuery]);

  useEffect(() => {
    if (!isSidebarOpen) {
      return undefined;
    }
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsSidebarOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isSidebarOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col lg:ml-[240px]">
        <TopHeader
          isSidebarOpen={isSidebarOpen}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />

        <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 p-4 sm:gap-[18px] sm:p-5 lg:gap-5 lg:p-6">
          <Outlet />
        </main>
      </div>

      <AddLeadModal />
      <ToastNotification />
    </div>
  );
}
