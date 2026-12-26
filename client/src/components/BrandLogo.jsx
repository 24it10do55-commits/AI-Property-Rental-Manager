const BrandLogo = ({ dark = false, subtitle = null, compact = false }) => {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
          dark
            ? "bg-teal-500 text-white shadow-sm"
            : "bg-teal-700 text-white shadow-sm shadow-teal-900/15"
        }`}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3.5 10.5L12 3.5L20.5 10.5V19.5C20.5 20.0523 20.0523 20.5 19.5 20.5H14.5V14.5H9.5V20.5H4.5C3.94772 20.5 3.5 20.0523 3.5 19.5V10.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="9.5" r="1.4" fill="currentColor" />
        </svg>
      </div>

      {!compact && (
        <div className="min-w-0 leading-tight">
          <p
            className={`truncate font-display text-[15px] font-bold tracking-tight ${
              dark ? "text-white" : "text-slate-900"
            }`}
          >
            PropRental<span className={dark ? "text-teal-400" : "text-teal-700"}>.ai</span>
          </p>
          {subtitle && (
            <p
              className={`truncate text-[11px] font-medium capitalize ${
                dark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default BrandLogo;

