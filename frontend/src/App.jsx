import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddApplication from "./pages/AddApplication";
import Applications from "./pages/Applications";
import DSA from "./pages/DSA";
import AdminDashboard from "./pages/AdminDashboard";

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
            path="/dashboard"
            element={
              <ProtectedRoute allowedRole="student">
                <Dashboard />
              </ProtectedRoute>
            } 
        />
        <Route 
            path="/add" 
            element={
              <ProtectedRoute allowedRole="student">
                <AddApplication />
              </ProtectedRoute>
            }
        />
        <Route
            path="/applications"
            element={
              <ProtectedRoute allowedRole="student">
                <Applications />
              </ProtectedRoute>
            }
        />
        <Route 
            path="/dsa" 
            element={
                <ProtectedRoute allowedRole="student">
                  <DSA />
                </ProtectedRoute>
            } 
        />
        <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
              </ProtectedRoute>
            }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;