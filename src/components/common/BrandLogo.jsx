import { Link } from "react-router-dom";

export function BrandLogo({ onClick }) {
  return (
    <Link
      to="/dashboard"
      onClick={onClick}
      aria-label="EduCRM — Về trang Tổng quan"
      className="group flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
    >
      <svg
        viewBox="0 0 48 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-9 shrink-0 transition-transform duration-150 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="educrmCapGrad" x1="12" y1="2" x2="36" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="55%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <linearGradient id="educrmBookGrad" x1="4" y1="16" x2="44" y2="41" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="55%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <linearGradient id="educrmLineGrad" x1="11" y1="31" x2="41" y2="17" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="55%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>

        {/* Graduation cap above the open book */}
        <path
          d="M24 3L11.5 8.5L24 14L36.5 8.5L24 3Z"
          fill="url(#educrmCapGrad)"
        />
        <path
          d="M16.5 12.2V16.6C16.5 17.4 20 19 24 19C28 19 31.5 17.4 31.5 16.6V12.2L24 15.6L16.5 12.2Z"
          fill="url(#educrmCapGrad)"
          opacity="0.92"
        />
        <circle cx="24" cy="8.5" r="1.25" fill="#F8FAFC" />
        <path
          d="M25.2 8.7L34.5 11.4V16.2"
          stroke="#EC4899"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="34.5" cy="17.1" r="1.35" fill="#EC4899" />

        {/* Open book outer cover and dual curved pages */}
        <path
          d="M6.5 21.5V36.8C6.5 37.8 7.3 38.5 8.3 38.4C13.6 37.9 19.3 38.8 24 41.2C28.7 38.8 34.4 37.9 39.7 38.4C40.7 38.5 41.5 37.8 41.5 36.8V21.5"
          stroke="url(#educrmBookGrad)"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 20.4C14.8 19.6 20 20.8 24 24.1C28 20.8 33.2 19.6 37.5 20.4V34.6C33.1 33.8 27.9 34.9 24 38C20.1 34.9 14.9 33.8 10.5 34.6V20.4Z"
          stroke="url(#educrmBookGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 24.1V38.2"
          stroke="#06B6D4"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Data network nodes & rising analytics arrow */}
        <path
          d="M14.5 31.2L19 26.8L23 30.8L28.5 25.5L32.8 28.4L39.8 19.2"
          stroke="url(#educrmLineGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 18.8L40.4 18.4L40.1 22.8"
          stroke="#06B6D4"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14.5" cy="31.2" r="2" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.6" />
        <circle cx="19" cy="26.8" r="2" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.6" />
        <circle cx="23" cy="30.8" r="2" fill="#0F172A" stroke="#EC4899" strokeWidth="1.6" />
        <circle cx="28.5" cy="25.5" r="2" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.6" />
        <circle cx="32.8" cy="28.4" r="2" fill="#0F172A" stroke="#EC4899" strokeWidth="1.6" />
      </svg>

      <div className="flex min-w-0 flex-col leading-none">
        <span className="text-[18px] font-extrabold tracking-tight">
          <span className="text-[#3B82F6]">Edu</span>
          <span className="text-[#06B6D4]">CRM</span>
          <span className="text-[#EC4899]">.</span>
        </span>
        <span className="mt-1 truncate text-[10px] font-medium tracking-wide text-slate-400">
          Admission &amp; Training CRM
        </span>
      </div>
    </Link>
  );
}
