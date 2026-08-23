import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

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

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="ml-64 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}