import axios from "axios";

export const getUsers = () => {
    const token = localStorage.getItem("token");

    return axios.get(
        "http://localhost:5000/api/admin/users", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};