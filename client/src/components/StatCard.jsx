const toneMap = {
  teal: "bg-teal-50 text-teal-700 border-teal-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  sky: "bg-sky-50 text-sky-700 border-sky-100",
  rose: "bg-rose-50 text-rose-700 border-rose-100",
  slate: "bg-slate-100 text-slate-700 border-slate-200/70",
};

const StatCard = ({ label, value, icon: Icon, tone = "teal", hint }) => {
  const iconTone = toneMap[tone] || toneMap.teal;

  return (
    <div className="card-surface rounded-2xl p-5 transition duration-200 hover:border-slate-300">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="tabular-nums mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${iconTone}`}
          >
            <Icon size={18} />
          </div>
        )}
      </div>
      {hint && <p className="mt-2.5 text-xs text-slate-400">{hint}</p>}
    </div>
  );
};

export default StatCard;

