import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { NavbarComponent } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

const Home = React.lazy(() => import('./pages/Customer/Home'));
const MenuPage = React.lazy(() => import('./pages/Customer/Menu'));
const FoodDetails = React.lazy(() => import('./pages/Customer/FoodDetails'));
const Cart = React.lazy(() => import('./pages/Customer/Cart'));
const Checkout = React.lazy(() => import('./pages/Customer/Checkout'));
const MyOrders = React.lazy(() => import('./pages/Customer/MyOrders'));
const OrderDetails = React.lazy(() => import('./pages/Customer/OrderDetails'));
const Profile = React.lazy(() => import('./pages/Customer/Profile'));
const Login = React.lazy(() => import('./pages/Customer/Login'));
const Register = React.lazy(() => import('./pages/Customer/Register'));

const AdminDashboard = React.lazy(() => import('./pages/Admin/AdminDashboard'));
const CategoryMgmt = React.lazy(() => import('./pages/Admin/CategoryMgmt'));
const FoodMgmt = React.lazy(() => import('./pages/Admin/FoodMgmt'));
const TableMgmt = React.lazy(() => import('./pages/Admin/TableMgmt'));
const OrderMgmt = React.lazy(() => import('./pages/Admin/OrderMgmt'));
const CustomerMgmt = React.lazy(() => import('./pages/Admin/CustomerMgmt'));
const PaymentMgmt = React.lazy(() => import('./pages/Admin/PaymentMgmt'));
const SalesReport = React.lazy(() => import('./pages/Admin/SalesReport'));

function App() {
  return (
    <AuthProvider>
      <NavbarComponent />
      <Container className="mt-4">
        <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/:id" element={<FoodDetails />} />
            <Route
              path="/cart"
              element={
                <ProtectedRoute allowedRoles={['customer']}>
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute allowedRoles={['customer']}>
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute allowedRoles={['customer']}>
                  <MyOrders />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:id"
              element={
                <ProtectedRoute allowedRoles={['customer']}>
                  <OrderDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute allowedRoles={['customer']}>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin-dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin', 'staff']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/categories"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <CategoryMgmt />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/foods"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <FoodMgmt />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/tables"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <TableMgmt />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute allowedRoles={['admin', 'staff']}>
                  <OrderMgmt />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/customers"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <CustomerMgmt />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/payments"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <PaymentMgmt />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/sales"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <SalesReport />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </Container>
    </AuthProvider>
  );
}

export default App;
