import SalesSummaryDashboardPage from "@/modules/dashboard/SalesSummaryDashboardPage";
import { Navigate, Route, Routes } from "react-router-dom";

export default function Path() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<SalesSummaryDashboardPage />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
