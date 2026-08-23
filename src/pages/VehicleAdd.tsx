import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import api from "../lib/api";
import axios from "axios";

interface FormData {
  name: string;
  brand: string;
  plateNumber: string;
  transmission: "MANUAL" | "AUTOMATIC";
  categoryId: string;
}

export default function VehicleAdd() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  // POST dengan useMutation
  const addMutation = useMutation({
  mutationFn: async (data: FormData) => {
    await api.post("/vehicles", data);
  },

  onSuccess: () => {
    // Invalidate queries agar data di-refresh
    queryClient.invalidateQueries({ queryKey: ["vehicles"] });

    // Redirect ke list
    navigate("/vehicles");
  },

  onError: (err: unknown) => {
    if (axios.isAxiosError(err)) {
      const message =
        err.response?.data?.message || "Gagal menambah kendaraan";

      alert(message);
    } else {
      alert("Gagal menambah kendaraan");
    }
  },
});

  const onSubmit = (data: FormData) => {
    addMutation.mutate(data);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Tambah Kendaraan</h2>
        <p className="text-gray-500 mt-1">Isi form di bawah untuk menambah kendaraan baru</p>
      </div>

      <div className="max-w-lg">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
        >
          <div className="space-y-4">
            {/* Nama */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kendaraan</label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? "border-red-500" : "border-gray-300"}`}
                placeholder="Contoh: Avanza"
                {...register("name", { required: "Nama wajib diisi" })}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* Merek */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Merek</label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.brand ? "border-red-500" : "border-gray-300"}`}
                placeholder="Contoh: Toyota"
                {...register("brand", { required: "Merek wajib diisi" })}
              />
              {errors.brand && <p className="text-red-500 text-xs mt-1">{errors.brand.message}</p>}
            </div>

            {/* Plat */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Plat</label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.plateNumber ? "border-red-500" : "border-gray-300"}`}
                placeholder="Contoh: B 1234 ABC"
                {...register("plateNumber", { required: "Plat wajib diisi" })}
              />
              {errors.plateNumber && <p className="text-red-500 text-xs mt-1">{errors.plateNumber.message}</p>}
            </div>

            {/* Transmisi */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Transmisi</label>
              <select
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.transmission ? "border-red-500" : "border-gray-300"}`}
                {...register("transmission", { required: "Transmisi wajib dipilih" })}
              >
                <option value="">-- Pilih --</option>
                <option value="MANUAL">MANUAL</option>
                <option value="AUTOMATIC">AUTOMATIC</option>
              </select>
              {errors.transmission && <p className="text-red-500 text-xs mt-1">{errors.transmission.message}</p>}
            </div>

            {/* Kategori */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
              <select
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.categoryId ? "border-red-500" : "border-gray-300"}`}
                {...register("categoryId", { required: "Kategori wajib dipilih" })}
              >
                <option value="">-- Pilih Kategori --</option>
                {/* GANTI dengan categoryId valid dari API */}
                <option value="PASTE_CATEGORY_ID_SUV">SUV</option>
                <option value="PASTE_CATEGORY_ID_MPV">MPV</option>
                <option value="PASTE_CATEGORY_ID_SEDAN">Sedan</option>
              </select>
              {errors.categoryId && <p className="text-red-500 text-xs mt-1">{errors.categoryId.message}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={addMutation.isPending}
              className={`w-full py-2.5 rounded-lg font-semibold transition-colors ${
                addMutation.isPending
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
              }`}
            >
              {addMutation.isPending ? "Menyimpan..." : "Simpan Kendaraan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}