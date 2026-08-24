import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import type { Vehicle } from "./types/Vehicle";
import { VehicleCard } from "./components/VehicleCard";
import { VehicleForm } from "./components/VehicleForm";

// TOKEN ADMIN - Ganti dengan token kamu dari https://rent-car-pkl.linkbee.id/token.html
const ADMIN_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ODc0NmQyMC1lZTZjLTQzMjUtYWEwOC1lYzg2N2IxODM0ZmUiLCJlbWFpbCI6ImFkbWluQHJlbnRjYXIuY29tIiwiaWF0IjoxNzg3NDkyMDU0LCJleHAiOjE3ODc0OTI5NTR9.sdCY0ZduStTifJt-bBY_1oCXTTSp_T2TL89SPlsGI_A";

function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // Fungsi fetch dipisah agar bisa dipanggil ulang
  const fetchVehicles = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      const response = await axios.get("https://rent-car-pkl.linkbee.id/api/vehicles");
      setVehicles(response.data.data);
    } catch (err) {
      setError("Gagal memuat data kendaraan dari server.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // useEffect tetap memanggil fetch saat mount
  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  // Handler POST - Tambah kendaraan
  const handleAddVehicle = async (data: { name: string; brand: string; plateNumber: string; transmission: "MANUAL" | "AUTOMATIC"; categoryId: string }) => {
    try {
      await axios.post(
        "https://rent-car-pkl.linkbee.id/api/vehicles",
        {
          name: data.name,
          brand: data.brand,
          plateNumber: data.plateNumber,
          transmission: data.transmission,
          categoryId: data.categoryId,
        },
        {
          headers: {
            Authorization: `Bearer ${ADMIN_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );
      // Re-fetch setelah sukses
      fetchVehicles();
    } catch (err: any) {
      const message = err.response?.data?.message || "Gagal menambah kendaraan";
      alert(message);
    }
  };

  // Handler DELETE - Hapus kendaraan
  const handleDeleteVehicle = async (id: string) => {
    const confirm = window.confirm("Apakah kamu yakin ingin menghapus kendaraan ini?");
    if (!confirm) return;

    try {
      await axios.delete(`https://rent-car-pkl.linkbee.id/api/vehicles/${id}`, {
        headers: {
          Authorization: `Bearer ${ADMIN_TOKEN}`,
        },
      });
      // Re-fetch setelah sukses
      fetchVehicles();
    } catch (err: any) {
      const message = err.response?.data?.message || "Gagal menghapus kendaraan";
      alert(message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2 text-center">
          Katalog Rent Car
        </h1>
        <p className="text-slate-500 text-center mb-10">
          Data diambil langsung dari API Real-time
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form di Kiri */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <VehicleForm onAddVehicle={handleAddVehicle} />
            </div>
          </div>

          {/* List di Kanan */}
          <div className="lg:col-span-2">
            {isLoading && (
              <div className="text-center py-20">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite] text-slate-800"></div>
                <p className="mt-4 text-slate-500">Mengambil data kendaraan...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                <p className="font-medium">Error:</p>
                <p>{error}</p>
              </div>
            )}

            {!isLoading && !error && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {vehicles.length === 0 ? (
                  <p className="text-slate-400 col-span-2 text-center py-10">Tidak ada kendaraan.</p>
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
        </div>
      </div>
    </div>
  );
}

export default App;