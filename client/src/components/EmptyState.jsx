const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="card-surface flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-400">
          <Icon size={22} />
        </div>
      )}
      <h3 className="font-display text-base font-semibold text-slate-900">
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
};

export default EmptyState;

