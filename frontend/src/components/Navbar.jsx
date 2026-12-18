import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
    const navigate = useNavigate();

    const storedUser = localStorage.getItem("user");
    let user = null;

    try {
        user = storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
        user = null;
    }

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        alert("Logged out successfully!");
        navigate("/");
    };

    return (
        <nav className="navbar">
            <h2 className="navbar-title">
                Placement Preparation Tracker
            </h2>

            <div className="navbar-links">
                {user?.role === "admin" ? (
                    <Link to="/admin">Admin Dashboard</Link>
                ) : user?.role === "student" ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>
                        {" | "}
                        <Link to="/applications">Applications</Link>
                        {" | "}
                        <Link to="/add">Add Application</Link>
                        {" | "}
                        <Link to="/dsa">DSA Tracker</Link>
                    </>
                ) : null}

                <button 
                    onClick={handleLogout}
                    className="logout-button"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;