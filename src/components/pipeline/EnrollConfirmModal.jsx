import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import {
  formatVnd,
  PAYMENT_METHODS,
  UPCOMING_CLASSES,
} from "../../data/mockLeadsData";

export function EnrollConfirmModal({ lead, onClose, onConfirm }) {
  const { activeRoleData } = useRole();
  const dynamicClasses = (activeRoleData?.classes || [])
    .filter((c) => c.enrolledSeats < c.maxSeats)
    .map((c) => ({
      code: c.classCode,
      label: `${c.classCode} • ${c.courseTitle} (KG ${c.startDate}, còn ${
        c.maxSeats - c.enrolledSeats
      } chỗ)`,
    }));
  const classOptions = dynamicClasses.length > 0 ? dynamicClasses : UPCOMING_CLASSES;

  const [classCode, setClassCode] = useState(classOptions[0].code);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [tuitionPaid, setTuitionPaid] = useState(18500000);
  const [note, setNote] = useState("");
  const classSelectRef = useRef(null);

  useEffect(() => {
    if (!lead) {
      return undefined;
    }
    const preferredCode =
      lead.trackInterest === "Frontend ReactJS"
        ? "FE-K18"
        : lead.trackInterest === "Backend Laravel/Node"
          ? "BE-K12"
          : "FS-K09";
    const defaultClass =
      classOptions.find((c) => c.code === preferredCode)?.code || classOptions[0].code;

    setClassCode(lead.enrollmentInfo?.classCode || defaultClass);
    setPaymentMethod(lead.enrollmentInfo?.paymentMethod || PAYMENT_METHODS[0]);
    setTuitionPaid(lead.enrollmentInfo?.tuitionPaid || lead.expectedTuition || 18500000);
    setNote(lead.enrollmentInfo?.note || "");

    const frame = window.requestAnimationFrame(() => {
      classSelectRef.current?.focus();
    });
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [lead, onClose]);

  if (!lead) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    onConfirm(lead.id, {
      classCode,
      paymentMethod,
      tuitionPaid,
      note,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="enroll-modal-title" className="text-[15.5px] font-bold text-slate-900">
              Xác nhận Chốt nhập học chính thức
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {lead.fullName} ({lead.phone}) &bull; Tự động tạo hồ sơ học viên chính thức
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:h-8 lg:w-8"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-[18px]">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="enroll-class-select" className="text-[12.5px] font-semibold text-slate-900">
              Lớp khai giảng dự kiến
            </label>
            <select
              ref={classSelectRef}
              id="enroll-class-select"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
            >
              {classOptions.map((cls) => (
                <option key={cls.code} value={cls.code}>
                  {cls.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="enroll-payment-method" className="text-[12.5px] font-semibold text-slate-900">
                Hình thức đóng học phí
              </label>
              <select
                id="enroll-payment-method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                {PAYMENT_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="enroll-tuition-paid" className="text-[12.5px] font-semibold text-slate-900">
                Học phí chốt thực thu (VNĐ)
              </label>
              <input
                id="enroll-tuition-paid"
                type="number"
                min={0}
                step={100000}
                value={tuitionPaid}
                onChange={(e) => setTuitionPaid(Number(e.target.value))}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50/80 px-4 py-3">
            <span className="text-xs font-semibold text-green-900">
              Ghi nhận doanh thu &amp; Xếp lớp {classCode}
            </span>
            <span className="text-lg font-bold text-green-700 tabular-nums">
              {formatVnd(tuitionPaid)}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="enroll-note" className="text-[12.5px] font-semibold text-slate-900">
              Ghi chú nhập học (tuỳ chọn)
            </label>
            <textarea
              id="enroll-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Đã nhận chuyển khoản cọc giữ chỗ, cấp tài khoản LMS..."
              className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:text-[13px]"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1.5 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-green-600 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              <CheckCircle2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Xác nhận Chốt nhập học</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
