import { useForm } from "react-hook-form";
import type { Vehicle } from "../types/vehicle";

interface VehicleFormProps {
  onAddVehicle: (vehicle: Vehicle) => void;
}

// Kita omit id karena nanti diisi otomatis, dan category kita ambil string dulu di form
type FormData = Omit<Vehicle, "id" | "category"> & {
  categoryName: string;
};

export function VehicleForm({ onAddVehicle }: VehicleFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    // Menyusun ulang data supaya strukturnya sama persis dengan API
    const newVehicle: Vehicle = {
      id: crypto.randomUUID(), // ID unik sementara
      name: data.name,
      brand: data.brand,
      plateNumber: data.plateNumber,
      transmission: data.transmission,
      category: {
        id: Date.now(), // ID kategori dummy
        name: data.categoryName,
      },
    };

    onAddVehicle(newVehicle);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Tambah Kendaraan Lokal</h2>
      <div className="space-y-4">
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nama Kendaraan</label>
          <input 
            type="text" 
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? "border-red-500" : "border-slate-300"}`}
            placeholder="Contoh: Avanza"
            {...register("name", { required: "Nama wajib diisi" })}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Merek</label>
          <input 
            type="text" 
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.brand ? "border-red-500" : "border-slate-300"}`}
            placeholder="Contoh: Toyota"
            {...register("brand", { required: "Merek wajib diisi" })}
          />
          {errors.brand && <p className="text-red-500 text-xs mt-1">{errors.brand.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Plat</label>
          <input 
            type="text" 
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.plateNumber ? "border-red-500" : "border-slate-300"}`}
            placeholder="Contoh: B 1234 ABC"
            {...register("plateNumber", { required: "Plat wajib diisi" })}
          />
          {errors.plateNumber && <p className="text-red-500 text-xs mt-1">{errors.plateNumber.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Transmisi</label>
          <select 
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.transmission ? "border-red-500" : "border-slate-300"}`}
            {...register("transmission", { required: "Transmisi wajib dipilih" })}
          >
            <option value="">-- Pilih --</option>
            <option value="MANUAL">MANUAL</option>
            <option value="AUTOMATIC">AUTOMATIC</option>
          </select>
          {errors.transmission && <p className="text-red-500 text-xs mt-1">{errors.transmission.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
          <input 
            type="text" 
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.categoryName ? "border-red-500" : "border-slate-300"}`}
            placeholder="Contoh: SUV"
            {...register("categoryName", { required: "Kategori wajib diisi" })}
          />
          {errors.categoryName && <p className="text-red-500 text-xs mt-1">{errors.categoryName.message}</p>}
        </div>

        <button 
          type="submit" 
          className="w-full bg-slate-800 text-white py-2.5 rounded-lg font-semibold hover:bg-slate-900 transition-colors"
        >
          Tambah ke List
        </button>
      </div>
    </form>
  );
}