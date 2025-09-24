import { useContext, useEffect, useState } from "react";
import API from "../helpers/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/dashboard");
        setMessage(res.data.message);
      } catch (err) {
        logout();
        navigate("/login");
      }
    };
    fetchDashboard();
  }, [logout, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
          Dashboard
        </h2>
        <p className="text-gray-600 text-center mb-2">{message}</p>
        <p className="text-gray-700 text-center mb-6">
          Welcome, <span className="font-semibold">{user?.email}</span>
        </p>

        <button
          onClick={logout}
          className="w-full py-2 px-4 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
