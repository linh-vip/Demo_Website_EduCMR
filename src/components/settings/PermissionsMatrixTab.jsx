import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CheckSquare,
  Filter,
  GraduationCap,
  Lock,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useRole } from "../../context/RoleContext";
import {
  getInitialRolePermissions,
  MATRIX_ROLE_COLUMNS,
  PERMISSION_MODULES,
} from "../../data/mockAdminData";

const MODULE_ICONS = {
  tasks: CheckSquare,
  leads: Users,
  pipeline: Filter,
  trials: CalendarCheck2,
  students: GraduationCap,
  courses: BookOpen,
  reports: BarChart3,
  settings: Settings,
};

function PermissionToggle({ checked, locked, label, onToggle }) {
  if (locked) {
    return (
      <div
        title="Quyền bảo vệ lõi của Quản trị viên — luôn được bật"
        className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#2563EB]"
      >
        <Lock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        <span>Đã khóa</span>
      </div>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] ${
        checked
          ? "border-[#2563EB] bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
          : "border-slate-300 bg-slate-200 hover:bg-slate-300/80"
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-150 ${
          checked ? "translate-x-5.5" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export function PermissionsMatrixTab() {
  const { rolePermissions, updateRolePermissions, resetRolePermissions } = useRole();
  const [draft, setDraft] = useState(() => structuredClone(rolePermissions));

  useEffect(() => {
    setDraft(structuredClone(rolePermissions));
  }, [rolePermissions]);

  const pendingChangesCount = useMemo(() => {
    let count = 0;
    PERMISSION_MODULES.forEach((mod) => {
      mod.permissions.forEach((perm) => {
        MATRIX_ROLE_COLUMNS.forEach((col) => {
          const savedVal = Boolean(rolePermissions[perm.key]?.[col.key]);
          const draftVal = Boolean(draft[perm.key]?.[col.key]);
          if (savedVal !== draftVal) {
            count += 1;
          }
        });
      });
    });
    return count;
  }, [draft, rolePermissions]);

  const handleToggleCell = (permKey, roleKey, isAdminLocked) => {
    if (roleKey === "admin" && isAdminLocked) {
      return;
    }
    setDraft((prev) => ({
      ...prev,
      [permKey]: {
        ...(prev[permKey] || {}),
        [roleKey]: !prev[permKey]?.[roleKey],
      },
    }));
  };

  const handleRestoreDefaults = () => {
    const defaults = getInitialRolePermissions();
    setDraft(defaults);
    resetRolePermissions();
  };

  const handleSave = () => {
    updateRolePermissions(draft);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Action Header Bar */}
      <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]"
          >
            <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-slate-900">
                Ma trận phân quyền theo vai trò
              </h3>
              {pendingChangesCount > 0 && (
                <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 tabular-nums">
                  {pendingChangesCount} thay đổi chưa lưu
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              Bật hoặc tắt quyền theo từng phân hệ. Các quyền lõi của Quản trị viên được khóa an toàn để bảo vệ quyền điều hành hệ thống.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRestoreDefaults}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Khôi phục mặc định</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
          >
            <Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Lưu thay đổi phân quyền</span>
          </button>
        </div>
      </section>

      {/* Permissions Matrix Table */}
      <section
        aria-label="Bảng ma trận phân quyền"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th
                  scope="col"
                  className="w-[42%] px-5 py-3.5 text-xs font-semibold text-slate-600"
                >
                  Phân hệ &amp; Chức năng nghiệp vụ
                </th>
                {MATRIX_ROLE_COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className="px-4 py-3.5 text-center text-xs font-semibold text-slate-700"
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSION_MODULES.map((mod) => {
                const ModuleIcon = MODULE_ICONS[mod.id] || Settings;
                return (
                  <FragmentModuleGroup
                    key={mod.id}
                    mod={mod}
                    ModuleIcon={ModuleIcon}
                    draft={draft}
                    onToggleCell={handleToggleCell}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function FragmentModuleGroup({ mod, ModuleIcon, draft, onToggleCell }) {
  return (
    <>
      <tr className="border-b border-slate-200 bg-slate-50/70">
        <td colSpan={5} className="px-5 py-2.5">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-[#2563EB]"
            >
              <ModuleIcon className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
            <span className="text-xs font-bold tracking-tight text-slate-800">
              {mod.label}
            </span>
          </div>
        </td>
      </tr>
      {mod.permissions.map((perm) => (
        <tr
          key={perm.key}
          className="border-b border-slate-200/80 transition-colors hover:bg-slate-50/60"
        >
          <td className="px-5 py-3.5 align-middle">
            <div className="text-sm font-medium text-slate-900">{perm.label}</div>
            <div className="mt-0.5 text-xs text-slate-500">{perm.description}</div>
          </td>
          {MATRIX_ROLE_COLUMNS.map((col) => {
            const isChecked = Boolean(draft[perm.key]?.[col.key]);
            const isLocked = col.key === "admin" && Boolean(perm.adminLocked);
            return (
              <td key={col.key} className="px-4 py-3.5 text-center align-middle">
                <div className="inline-flex justify-center">
                  <PermissionToggle
                    checked={isChecked}
                    locked={isLocked}
                    label={`${perm.label} — ${col.label}`}
                    onToggle={() => handleToggleCell(perm.key, col.key, perm.adminLocked)}
                  />
                </div>
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
