import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import VehicleList from "./pages/VehicleList";
import VehicleAdd from "./pages/VehicleAdd";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/vehicles" replace />} />
      <Route path="/vehicles" element={<MainLayout />}>
        <Route index element={<VehicleList />} />
        <Route path="new" element={<VehicleAdd />} />
      </Route>
    </Routes>
  );
}

export default App;