import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { normalizeVietnameseText, useRole } from "../context/RoleContext";
import { StudentSummaryStats } from "../components/students/StudentSummaryStats";
import { StudentFilterBar } from "../components/students/StudentFilterBar";
import { StudentTable } from "../components/students/StudentTable";
import { CreateUpsellModal } from "../components/students/CreateUpsellModal";

export function StudentsPage() {
  const navigate = useNavigate();
  const {
    currentRole,
    activeRoleData,
    searchQuery,
    setSearchQuery,
    remindInstallment2,
    createUpsellDeal,
  } = useRole();

  const [quickFilter, setQuickFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [tuitionFilter, setTuitionFilter] = useState("all");
  const [upsellFilter, setUpsellFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");
  const [upsellStudent, setUpsellStudent] = useState(null);

  const canViewFinance = currentRole !== "mentor";
  const showSalesTools = currentRole === "manager" || currentRole === "admin";
  const allStudents = activeRoleData.students || [];

  useEffect(() => {
    if (!showSalesTools) {
      setAssigneeFilter("all");
    }
    if (!canViewFinance) {
      setTuitionFilter("all");
      setUpsellFilter("all");
      if (quickFilter === "tuition_due" || quickFilter === "upsell") {
        setQuickFilter("all");
      }
    }
  }, [showSalesTools, canViewFinance, quickFilter]);

  const summaryStats = useMemo(() => {
    const scopeStudents =
      showSalesTools && assigneeFilter !== "all"
        ? allStudents.filter((s) => s.assigneeId === assigneeFilter)
        : allStudents;

    return {
      all: scopeStudents.length,
      capstone: scopeStudents.filter((s) => s.isCapstonePhase).length,
      tuition_due: scopeStudents.filter(
        (s) =>
          s.tuitionStatus === "Chờ đóng đợt 2" || s.tuitionStatus === "Quá hạn đợt 2"
      ).length,
      upsell: scopeStudents.filter((s) => s.upsellStatus === "Gợi ý Upsell").length,
    };
  }, [allStudents, showSalesTools, assigneeFilter]);

  const filteredStudents = useMemo(() => {
    const query = normalizeVietnameseText(searchQuery.trim());
    const queryDigits = searchQuery.replace(/\D/g, "");

    return allStudents.filter((student) => {
      if (quickFilter === "capstone" && !student.isCapstonePhase) {
        return false;
      }
      if (
        quickFilter === "tuition_due" &&
        student.tuitionStatus !== "Chờ đóng đợt 2" &&
        student.tuitionStatus !== "Quá hạn đợt 2"
      ) {
        return false;
      }
      if (quickFilter === "upsell" && student.upsellStatus !== "Gợi ý Upsell") {
        return false;
      }

      if (courseFilter !== "all" && student.trackInterest !== courseFilter) {
        return false;
      }
      if (canViewFinance && tuitionFilter !== "all" && student.tuitionStatus !== tuitionFilter) {
        return false;
      }
      if (canViewFinance && upsellFilter !== "all" && student.upsellStatus !== upsellFilter) {
        return false;
      }
      if (showSalesTools && assigneeFilter !== "all" && student.assigneeId !== assigneeFilter) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = normalizeVietnameseText(
        `${student.studentCode} ${student.fullName} ${student.phone} ${student.classCode} ${student.trackInterest} ${student.mentorName} ${student.assigneeName}`
      );
      const rawPhoneDigits = student.phone.replace(/\D/g, "");

      return (
        haystack.includes(query) ||
        (queryDigits.length > 0 && rawPhoneDigits.includes(queryDigits))
      );
    });
  }, [
    allStudents,
    quickFilter,
    courseFilter,
    tuitionFilter,
    upsellFilter,
    assigneeFilter,
    showSalesTools,
    canViewFinance,
    searchQuery,
  ]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setQuickFilter("all");
    setCourseFilter("all");
    setTuitionFilter("all");
    setUpsellFilter("all");
    setAssigneeFilter("all");
  };

  return (
    <>
      <section className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Quản lý Học viên chính thức &amp; Hồ sơ 360°
          </h2>
          <p className="mt-0.5 text-[13px] text-slate-500">
            {canViewFinance
              ? `Theo dõi tiến độ học phần, học phí 2 đợt và cơ hội nâng cao (${allStudents.length} học viên)`
              : `Chế độ ${activeRoleData.roleLabel}: Theo dõi tiến độ học phần và chấm đồ án cuối khóa (${allStudents.length} học viên)`}
          </p>
        </div>
      </section>

      <StudentSummaryStats
        stats={summaryStats}
        activeQuickFilter={quickFilter}
        onSelectQuickFilter={setQuickFilter}
        canViewFinance={canViewFinance}
      />

      <StudentFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        courseFilter={courseFilter}
        onCourseChange={setCourseFilter}
        tuitionFilter={tuitionFilter}
        onTuitionChange={setTuitionFilter}
        upsellFilter={upsellFilter}
        onUpsellChange={setUpsellFilter}
        assigneeFilter={assigneeFilter}
        onAssigneeChange={setAssigneeFilter}
        showAssigneeFilter={showSalesTools}
        canViewFinance={canViewFinance}
        quickFilter={quickFilter}
        onResetFilters={handleResetFilters}
      />

      <StudentTable
        students={filteredStudents}
        canViewFinance={canViewFinance}
        showSalesColumn={showSalesTools}
        onOpenDetail={(studentId) => navigate(`/students/${studentId}`)}
        onRemindTuition={remindInstallment2}
        onOpenUpsell={(student) => setUpsellStudent(student)}
        onResetFilters={handleResetFilters}
      />

      {canViewFinance && (
        <CreateUpsellModal
          student={upsellStudent}
          onClose={() => setUpsellStudent(null)}
          onConfirm={createUpsellDeal}
        />
      )}
    </>
  );
}
