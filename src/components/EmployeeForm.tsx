import { useForm } from "react-hook-form";
import type { Employee } from "../types/employee";

interface EmployeeFormProps {
  onAddEmployee: (newEmployee: Employee) => void;
}

interface EmployeeFormData {
  name: string;
  role: string;
  department: string;
}

export default function EmployeeForm({
  onAddEmployee,
}: EmployeeFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeFormData>();

  const onSubmit = (data: EmployeeFormData) => {
    const newEmployee: Employee = {
      id: Date.now(),
      name: data.name,
      role: data.role,
      department: data.department,
      isActive: true,
    };

    onAddEmployee(newEmployee);

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl bg-white p-6 shadow-md"
    >
      <h2 className="mb-6 text-2xl font-bold text-gray-800">
        Tambah Karyawan
      </h2>

      {/* Nama */}
      <div className="mb-4">
        <label className="mb-2 block font-medium text-gray-700">
          Nama
        </label>

        <input
          type="text"
          {...register("name", {
            required: "Nama wajib diisi",
          })}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          placeholder="Masukkan nama"
        />

        {errors.name && (
          <p className="mt-1 text-sm text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Role */}
      <div className="mb-4">
        <label className="mb-2 block font-medium text-gray-700">
          Role
        </label>

        <input
          type="text"
          {...register("role", {
            required: "Role wajib diisi",
          })}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          placeholder="Contoh: Frontend Developer"
        />

        {errors.role && (
          <p className="mt-1 text-sm text-red-500">
            {errors.role.message}
          </p>
        )}
      </div>

      {/* Department */}
      <div className="mb-6">
        <label className="mb-2 block font-medium text-gray-700">
          Department
        </label>

        <input
          type="text"
          {...register("department", {
            required: "Department wajib diisi",
          })}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          placeholder="Contoh: IT"
        />

        {errors.department && (
          <p className="mt-1 text-sm text-red-500">
            {errors.department.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
      >
        Simpan Data
      </button>
    </form>
  );
}