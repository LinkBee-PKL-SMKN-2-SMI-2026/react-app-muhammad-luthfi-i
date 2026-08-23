import type { Employee } from "../types/employee";

interface EmployeeCardProps {
  employee: Employee;
}

const departmentColors: Record<string, string> = {
  IT: "border-blue-500",
  HR: "border-green-500",
  Finance: "border-yellow-500",
  Marketing: "border-pink-500",
  Operations: "border-purple-500",
};

export default function EmployeeCard({
  employee,
}: EmployeeCardProps) {
  const borderColor =
    departmentColors[employee.department] ?? "border-gray-300";

  return (
    <div
      className={`rounded-xl border-2 ${borderColor} bg-white p-5 shadow-md`}
    >
      <h2 className="text-xl font-bold text-gray-800">
        {employee.name}
      </h2>

      <p className="mt-2 text-gray-600">
        {employee.role}
      </p>

      <p className="mt-1 text-sm text-gray-500">
        Department: {employee.department}
      </p>

      <span
        className={`mt-4 inline-block rounded-full px-3 py-1 text-sm font-medium ${
          employee.isActive
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {employee.isActive ? "Active" : "Inactive"}
      </span>
    </div>
  );
}