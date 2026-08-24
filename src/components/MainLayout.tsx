import { Link, Outlet, useLocation } from "react-router-dom";

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white fixed h-full flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold">Rent Car</h1>
        </div>

        {/* Menu */}
        <nav className="p-4 flex-1">
          <ul className="space-y-2">
            <li>
              <Link
                to="/vehicles"
                className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                  location.pathname === "/vehicles"
                    ? "bg-gray-700 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                🚗 Katalog Kendaraan
              </Link>
            </li>
            <li>
              <Link
                to="/vehicles/new"
                className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                  location.pathname === "/vehicles/new"
                    ? "bg-gray-700 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                ➕ Tambah Kendaraan
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Content */}
      <main className="ml-64 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}