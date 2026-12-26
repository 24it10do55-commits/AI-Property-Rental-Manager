import { FiHome, FiMapPin, FiMaximize2 } from "react-icons/fi";
import { imageUrl } from "../services/api";
import StatusBadge from "./StatusBadge";

const PropertyCard = ({ property, showStatus = false, footerRight, actions }) => {
  return (
    <div className="group card-interactive flex h-full flex-col overflow-hidden rounded-2xl">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-slate-100">
        {property.images?.[0] ? (
          <img
            src={imageUrl(property.images[0])}
            alt={property.title}
            className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-slate-400">
            <FiHome size={28} />
            <span className="text-[11px] font-medium">No photo uploaded</span>
          </div>
        )}

        {/* Top badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-sm backdrop-blur-sm">
            {property.categoryId?.categoryName || "Property"}
          </span>

          {showStatus && property.status && (
            <StatusBadge
              status={property.status}
              withDot
              className="bg-white/95 shadow-sm backdrop-blur-sm"
            />
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 font-display text-[15px] font-semibold text-slate-900 transition-colors group-hover:text-teal-700">
            {property.title}
          </h3>
        </div>

        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
          <FiMapPin size={13} className="shrink-0 text-slate-400" />
          <span className="truncate">{property.location}</span>
        </p>

        {/* Specs strip */}
        {(property.bedRooms !== undefined ||
          property.bathRooms !== undefined ||
          property.area !== undefined) && (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
            {property.bedRooms !== undefined && (
              <span>{property.bedRooms} Bed</span>
            )}
            {property.bathRooms !== undefined && (
              <>
                <span className="text-slate-300">•</span>
                <span>{property.bathRooms} Bath</span>
              </>
            )}
            {property.area ? (
              <>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1">
                  <FiMaximize2 size={11} className="text-slate-400" />
                  {property.area} sqft
                </span>
              </>
            ) : null}
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            <p className="tabular-nums font-display text-base font-bold text-slate-900">
              ₹{property.price?.toLocaleString()}
              <span className="font-sans text-xs font-normal text-slate-500">
                /mo
              </span>
            </p>
            {footerRight}
          </div>

          {actions && <div className="mt-3.5 flex gap-2">{actions}</div>}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;

