import { useState } from "react";
import { useForm } from "react-hook-form";
import type { VehicleFormData } from "../types/Vehicle";

interface VehicleFormProps {
  onAddVehicle: (data: VehicleFormData) => void;
}

export function VehicleForm({ onAddVehicle }: VehicleFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VehicleFormData>();

  const onSubmit = async (data: VehicleFormData) => {
    setIsSubmitting(true);
    try {
      await onAddVehicle(data);
      reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit"
    >
      <h2 className="text-xl font-bold text-slate-800 mb-4">
        Tambah Kendaraan Lokal
      </h2>
      <div className="space-y-4">
        {/* Nama Kendaraan */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Nama Kendaraan
          </label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? "border-red-500" : "border-slate-300"
            }`}
            placeholder="Contoh: Avanza"
            {...register("name", { required: "Nama wajib diisi" })}
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Merek */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Merek
          </label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.brand ? "border-red-500" : "border-slate-300"
            }`}
            placeholder="Contoh: Toyota"
            {...register("brand", { required: "Merek wajib diisi" })}
          />
          {errors.brand && (
            <p className="text-red-500 text-xs mt-1">{errors.brand.message}</p>
          )}
        </div>

        {/* Nomor Plat */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Nomor Plat
          </label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.plateNumber ? "border-red-500" : "border-slate-300"
            }`}
            placeholder="Contoh: B 1234 ABC"
            {...register("plateNumber", { required: "Plat wajib diisi" })}
          />
          {errors.plateNumber && (
            <p className="text-red-500 text-xs mt-1">
              {errors.plateNumber.message}
            </p>
          )}
        </div>

        {/* Transmisi */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Transmisi
          </label>
          <select
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
              errors.transmission ? "border-red-500" : "border-slate-300"
            }`}
            {...register("transmission", { required: "Transmisi wajib dipilih" })}
          >
            <option value="">-- Pilih --</option>
            <option value="MANUAL">MANUAL</option>
            <option value="AUTOMATIC">AUTOMATIC</option>
          </select>
          {errors.transmission && (
            <p className="text-red-500 text-xs mt-1">
              {errors.transmission.message}
            </p>
          )}
        </div>

        {/* Kategori - Hardcoded categoryId */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Kategori
          </label>
          <select
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
              errors.categoryId ? "border-red-500" : "border-slate-300"
            }`}
            {...register("categoryId", { required: "Kategori wajib dipilih" })}
          >
            <option value="">-- Pilih Kategori --</option>
            {/* 
              GANTI UUID DI BAWAH INI dengan categoryId yang valid dari API GET
              Buka tab Network, lihat response GET /vehicles, copy category.id
            */}
            <option value="PASTE_CATEGORY_ID_SUV_DISINI">SUV</option>
            <option value="PASTE_CATEGORY_ID_MPV_DISINI">MPV</option>
            <option value="PASTE_CATEGORY_ID_SEDAN_DISINI">Sedan</option>
            <option value="PASTE_CATEGORY_ID_HATCHBACK_DISINI">Hatchback</option>
          </select>
          {errors.categoryId && (
            <p className="text-red-500 text-xs mt-1">
              {errors.categoryId.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-2.5 rounded-lg font-semibold transition-colors ${
            isSubmitting
              ? "bg-slate-400 text-slate-200 cursor-not-allowed"
              : "bg-slate-800 text-white hover:bg-slate-900 cursor-pointer"
          }`}
        >
          {isSubmitting ? "Menyimpan..." : "Tambah ke List"}
        </button>
      </div>
    </form>
  );
}