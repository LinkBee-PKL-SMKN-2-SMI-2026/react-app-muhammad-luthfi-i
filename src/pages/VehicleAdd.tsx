import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  brand: string;
  plateNumber: string;
  transmission: "MANUAL" | "AUTOMATIC";
  categoryId: string;
}

export default function VehicleAdd() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const ADMIN_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ODc0NmQyMC1lZTZjLTQzMjUtYWEwOC1lYzg2N2IxODM0ZmUiLCJlbWFpbCI6ImFkbWluQHJlbnRjYXIuY29tIiwiaWF0IjoxNzg3NDkyODEyLCJleHAiOjE3ODc0OTM3MTJ9.7vo5jWdyq-XEeABsPng0YwjT4PwY5D_M4b2yy99t2Kg";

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

      // Redirect ke halaman daftar setelah sukses
      navigate("/vehicles");
    } catch (err: any) {
      const message =
        err.response?.data?.message || "Gagal menambah kendaraan";
      alert(message);
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Tambah Kendaraan</h2>
        <p className="text-gray-500 mt-1">
          Isi form di bawah untuk menambah kendaraan baru
        </p>
      </div>

      <div className="max-w-lg">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
        >
          <div className="space-y-4">
            {/* Nama Kendaraan */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Kendaraan
              </label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.name ? "border-red-500" : "border-gray-300"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Merek
              </label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.brand ? "border-red-500" : "border-gray-300"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nomor Plat
              </label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.plateNumber ? "border-red-500" : "border-gray-300"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Transmisi
              </label>
              <select
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
                  errors.transmission ? "border-red-500" : "border-gray-300"
                }`}
                {...register("transmission", {
                  required: "Transmisi wajib dipilih",
                })}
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

            {/* Kategori */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kategori
              </label>
              <select
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
                  errors.categoryId ? "border-red-500" : "border-gray-300"
                }`}
                {...register("categoryId", {
                  required: "Kategori wajib dipilih",
                })}
              >
                <option value="">-- Pilih Kategori --</option>
                {/* GANTI UUID dengan categoryId valid dari API */}
                <option value="7fdb7fdb-4a93-4c78-858b-32c6457aa15b">SUV</option>
                <option value="7fdb7fdb-4a93-4c78-858b-32c6457aa15b">MPV</option>
                <option value="7fdb7fdb-4a93-4c78-858b-32c6457aa15b">Sedan</option>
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
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
              }`}
            >
              {isSubmitting ? "Menyimpan..." : "Simpan Kendaraan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}