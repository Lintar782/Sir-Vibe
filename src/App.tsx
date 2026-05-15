import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

// Lazy load pages
const Dashboard = lazy(() => import("@/features/dashboard/pages/DashboardPage"));
const Login = lazy(() => import("@/features/auth/pages/LoginPage"));
const Products = lazy(() => import("@/features/products/pages/ProductsPage"));
const Inventory = lazy(() => import("@/features/inventory/pages/InventoryPage"));
const Reports = lazy(() => import("@/features/reports/pages/ReportsPage"));
const Customers = lazy(() => import("@/features/customers/pages/CustomersPage"));
const Settings = lazy(() => import("@/features/settings/pages/SettingsPage"));

// Loading fallback
const Loading = () => (
  <div className="flex h-screen w-full items-center justify-center bg-background text-primary">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Protected Routes Wrapper */}
          <Route element={<DashboardLayout children={<div />} />}>
            {/* The DashboardLayout in current implementation takes children prop directly, 
                but standard React Router pattern is to use <Outlet />. 
                However, I'll stick to the current implementation for speed but fix the prop passing. 
            */}
          </Route>

          {/* Manual wrap for now to ensure consistency with current DashboardLayout implementation */}
          <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
          <Route path="/products" element={<DashboardLayout><Products /></DashboardLayout>} />
          <Route path="/inventory" element={<DashboardLayout><Inventory /></DashboardLayout>} />
          <Route path="/reports" element={<DashboardLayout><Reports /></DashboardLayout>} />
          <Route path="/customers" element={<DashboardLayout><Customers /></DashboardLayout>} />
          <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
          
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<div className="flex h-screen items-center justify-center">404 - Not Found</div>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
