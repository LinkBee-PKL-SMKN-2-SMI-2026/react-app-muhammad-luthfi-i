import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import VehicleList from "./pages/VehicleList";
import VehicleAdd from "./pages/VehicleAdd";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/vehicles"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<VehicleList />} />
        <Route path="new" element={<VehicleAdd />} />
      </Route>
      <Route path="*" element={<Navigate to="/vehicles" replace />} />
    </Routes>
  );
}

export default App;