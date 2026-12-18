import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    let user = null;

    try {
        user = storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
        user = null;
    }

    if (!token || !user) {
        return <Navigate to="/" replace />;
    }

    if (allowedRole && user.role != allowedRole) {
        if (user.role === "admin") {
            return <Navigate to="/admin" replace />;
        }

        return <Navigate to="/dashboard" replace/>;
    }

    return children;
}

export default ProtectedRoute;