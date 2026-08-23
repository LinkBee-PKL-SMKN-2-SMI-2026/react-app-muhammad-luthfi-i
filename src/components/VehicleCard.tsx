import type { Vehicle } from "../types/vehicle";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      {/* Nama + Badge */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-bold text-gray-800 text-sm leading-tight pr-2">
          {vehicle.name}
        </h3>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0 ${
            vehicle.transmission === "AUTOMATIC"
              ? "bg-blue-100 text-blue-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {vehicle.transmission}
        </span>
      </div>

      {/* Info */}
      <div className="space-y-1 text-xs">
        <p className="text-gray-500">
          <span className="font-medium text-gray-700">Brand:</span> {vehicle.brand}
        </p>
        <p className="text-gray-500">
          <span className="font-medium text-gray-700">Plat:</span> {vehicle.plateNumber}
        </p>
        <p className="text-gray-500">
          <span className="font-medium text-gray-700">Kategori:</span> {vehicle.category.name}
        </p>
      </div>
    </div>
  );
}