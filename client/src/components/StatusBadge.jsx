import {
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiKey,
  FiSlash,
  FiShield,
  FiUser,
  FiHome,
} from "react-icons/fi";

const badgeMap = {
  available: {
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    dot: "bg-emerald-500",
    Icon: FiCheckCircle,
  },
  approved: {
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    dot: "bg-emerald-500",
    Icon: FiCheckCircle,
  },
  active: {
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    dot: "bg-emerald-500",
    Icon: FiCheckCircle,
  },
  pending: {
    classes: "bg-amber-50 text-amber-700 border-amber-200/80",
    dot: "bg-amber-500",
    Icon: FiClock,
  },
  rented: {
    classes: "bg-sky-50 text-sky-700 border-sky-200/80",
    dot: "bg-sky-500",
    Icon: FiKey,
  },
  rejected: {
    classes: "bg-rose-50 text-rose-700 border-rose-200/80",
    dot: "bg-rose-500",
    Icon: FiXCircle,
  },
  inactive: {
    classes: "bg-slate-100 text-slate-600 border-slate-200",
    dot: "bg-slate-400",
    Icon: FiSlash,
  },
  user: {
    classes: "bg-sky-50 text-sky-700 border-sky-200/80",
    dot: "bg-sky-500",
    Icon: FiUser,
  },
  owner: {
    classes: "bg-amber-50 text-amber-700 border-amber-200/80",
    dot: "bg-amber-500",
    Icon: FiHome,
  },
  admin: {
    classes: "bg-teal-50 text-teal-800 border-teal-200/80",
    dot: "bg-teal-600",
    Icon: FiShield,
  },
};

const StatusBadge = ({ status, withIcon = false, withDot = false, className = "" }) => {
  const key = (status || "").toLowerCase();
  const config = badgeMap[key] || {
    classes: "bg-slate-100 text-slate-600 border-slate-200",
    dot: "bg-slate-400",
    Icon: FiClock,
  };
  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize tracking-wide ${config.classes} ${className}`}
    >
      {withDot && <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />}
      {withIcon && <Icon size={12} />}
      {status || "Unknown"}
    </span>
  );
};

export default StatusBadge;

