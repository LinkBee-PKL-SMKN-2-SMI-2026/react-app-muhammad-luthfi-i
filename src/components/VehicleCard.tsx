import type { Vehicle } from "../types/Vehicle";

interface VehicleCardProps {
  vehicle: Vehicle;
  onDelete: (id: string) => void;
}

export default function VehicleCard({ vehicle, onDelete }: VehicleCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 relative">
      {/* Tombol Hapus - Pojok Kanan Atas */}
      <button
        onClick={() => onDelete(vehicle.id)}
        className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded cursor-pointer transition-colors"
      >
        Hapus
      </button>

      {/* Nama + Badge Transmisi */}
      <div className="flex justify-between items-start mb-3 pr-12">
        <h3 className="font-bold text-gray-800 text-sm leading-tight">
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