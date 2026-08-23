import type { Vehicle } from "../types/Vehicle";

interface VehicleCardProps {
  vehicle: Vehicle;
  onDelete: (id: string) => void;
}

export function VehicleCard({ vehicle, onDelete }: VehicleCardProps) {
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
      <div className="space-y-1 text-xs mb-3">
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

      {/* Tombol Hapus */}
      <button
        onClick={() => onDelete(vehicle.id)}
        className="w-full bg-red-500 hover:bg-red-600 text-white text-xs font-semibold py-1.5 rounded transition-colors cursor-pointer"
      >
        Hapus
      </button>
    </div>
  );
}