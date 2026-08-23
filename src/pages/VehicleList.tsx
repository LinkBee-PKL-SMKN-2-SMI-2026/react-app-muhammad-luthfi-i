import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../lib/api";
import type { Vehicle } from "../types/Vehicle";
import VehicleCard from "../components/VehicleCard";
import axios from "axios";

export default function VehicleList() {
  const queryClient = useQueryClient();

  // GET dengan useQuery
  const { data: vehicles = [], isLoading, error } = useQuery<Vehicle[]>({
    queryKey: ["vehicles"],
    queryFn: async () => {
      const response = await api.get("/vehicles");
      return response.data.data;
    },
  });

  // DELETE dengan useMutation
  const deleteMutation = useMutation({
  mutationFn: async (id: string) => {
    await api.delete(`/vehicles/${id}`);
  },

  onSuccess: () => {
    // Invalidate queries agar data di-refresh otomatis
    queryClient.invalidateQueries({ queryKey: ["vehicles"] });
  },

  onError: (err: unknown) => {
    if (axios.isAxiosError(err)) {
      const message =
        err.response?.data?.message || "Gagal menghapus kendaraan";

      alert(message);
    } else {
      alert("Gagal menghapus kendaraan");
    }
  },
});

  const handleDelete = (id: string) => {
    const confirm = window.confirm("Apakah kamu yakin ingin menghapus kendaraan ini?");
    if (confirm) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Daftar Kendaraan</h2>

      {isLoading && (
        <div className="text-center py-20">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent text-gray-800"></div>
          <p className="mt-4 text-gray-500">Mengambil data kendaraan...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p className="font-medium">Error:</p>
          <p>Gagal memuat data kendaraan dari server.</p>
        </div>
      )}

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
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}