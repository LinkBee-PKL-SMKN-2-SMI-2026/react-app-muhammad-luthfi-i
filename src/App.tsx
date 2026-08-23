import { useState } from "react";
import EmployeeCard from "./components/EmployeeCard";
import EmployeeForm from "./components/EmployeeForm";
import type { Employee } from "./types/employee";

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const handleAddEmployee = (newEmployee: Employee) => {
    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee,
    ]);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">
          Data Karyawan
        </h1>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Form */}
          <div>
            <EmployeeForm
              onAddEmployee={handleAddEmployee}
            />
          </div>

          {/* List Karyawan */}
          <div>
            <h2 className="mb-4 text-2xl font-bold text-gray-800">
              List Karyawan
            </h2>

            {employees.length === 0 ? (
              <div className="rounded-xl bg-white p-6 text-center text-gray-500 shadow-md">
                Belum ada data karyawan.
              </div>
            ) : (
              <div className="grid gap-4">
                {employees.map((employee) => (
                  <EmployeeCard
                    key={employee.id}
                    employee={employee}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}