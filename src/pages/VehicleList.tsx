import { useState, useEffect } from "react";
import axios from "axios";
import type { Vehicle } from "../types/Vehicle";
import VehicleCard from "../components/VehicleCard";

export default function VehicleList() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setIsLoading(true);
        setError("");
        const response = await axios.get(
          "https://rent-car-pkl.linkbee.id/api/vehicles"
        );
        setVehicles(response.data.data);
      } catch (err) {
        setError("Gagal memuat data kendaraan dari server.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  const handleDeleteVehicle = async (id: string) => {
    const confirm = window.confirm(
      "Apakah kamu yakin ingin menghapus kendaraan ini?"
    );
    if (!confirm) return;

    const ADMIN_TOKEN = "PASTE_TOKEN_KAMU_DISINI";

    try {
      await axios.delete(
        `https://rent-car-pkl.linkbee.id/api/vehicles/${id}`,
        {
          headers: {
            Authorization: `Bearer ${ADMIN_TOKEN}`,
          },
        }
      );
      // Re-fetch
      const response = await axios.get(
        "https://rent-car-pkl.linkbee.id/api/vehicles"
      );
      setVehicles(response.data.data);
    } catch (err: any) {
      const message =
        err.response?.data?.message || "Gagal menghapus kendaraan";
      alert(message);
    }
  };

  return (
    <div>
      {/* Header - Sesuai temanmu */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Daftar Kendaraan
      </h2>

      {/* Loading */}
      {isLoading && (
        <div className="text-center py-20">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent text-gray-800"></div>
          <p className="mt-4 text-gray-500">Mengambil data kendaraan...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p className="font-medium">Error:</p>
          <p>{error}</p>
        </div>
      )}

      {/* Data */}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {vehicles.length === 0 ? (
            <p className="text-gray-400 col-span-3 text-center py-10">
              Tidak ada kendaraan.
            </p>
          ) : (
            vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onDelete={handleDeleteVehicle}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}