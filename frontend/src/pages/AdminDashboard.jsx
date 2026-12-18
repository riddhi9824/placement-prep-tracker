import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getUsers } from "../services/adminService";
import "../styles/AdminDashboard.css";

function AdminDashboard () {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await getUsers();
                setUsers(response.data.users);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load registered users."
                );
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    return (
        <div>
            <Navbar />

            <div className="admin-dashboard-container">
                <h1>Admin Dashboard</h1>

                <p className="admin-dashboard-description">
                    Manage and view registered users of the
                    Placement Preparation Tracker.
                </p>

                <div className="admin-summary">
                    <h2>Total Registered Users</h2>
                    <p>{loading ? "Loading..." : users.length}</p>
                </div>

                <div className="admin-users-section">
                    <h2>Registered Users</h2>

                    {loading ? (
                        <p>Loading users...</p>
                    ) : error ? (
                        <p className="admin-error">{error}</p>
                    ) : users.length === 0 ? (
                        <p>No registered users found.</p>
                    ) : (
                        <div className="admin-table-wrapper">
                            <table className="admin-users-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Registered On</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user._id}>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>
                                                <span
                                                    className={`admin-role-badge ${user.role}`}
                                                >
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>
                                                {user.createdAt
                                                    ? new Date(
                                                        user.createdAt
                                                    ).toLocaleDateString()
                                                    : "N/A"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;