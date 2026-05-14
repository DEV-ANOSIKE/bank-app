import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaWallet,
  FaMoneyBillWave,
  FaSignOutAlt
} from "react-icons/fa";

import API from "../api/api";
import { Link } from "react-router-dom";

export default function Dashboard() {

  const navigate = useNavigate();

  const userData = localStorage.getItem("user");

  const user = userData ? JSON.parse(userData) : null;

  const [transactions, setTransactions] = useState([]);
  const [balance, setBalance] = useState(0);

  // ===================== FETCH TRANSACTIONS =====================
  const fetchTransactions = async () => {
    try {
      const userId = user?.id || user?.user_id;

      console.log("User ID:", userId);

      const response = await API.get(
  `transactions.php?user_id=${user?.id}`,
  {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  }
);

      console.log("API RESPONSE:", response.data);

      setTransactions(response.data.transactions || response.data || []);

    } catch (error) {
      console.log(error);
    }
  };

  // ===================== FETCH BALANCE =====================
 const fetchBalance = async () => {
  try {
    const userId = user?.id || user?.user_id;

    console.log("Fetching balance for:", userId);

    const res = await API.get(
      `balance.php?user_id=${userId}`
    );

    console.log("BALANCE RESPONSE:", res.data);

    setBalance(res.data.balance ?? 0);

  } catch (err) {
    console.log("Balance error:", err);
  }
  };

  // ===================== LOGOUT =====================
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ===================== WITHDRAW =====================
  const handleWithdraw = () => {
    window.open(
      "https://wa.me/2348012345678?text=Hello,%20I%20want%20to%20withdraw%20my%20funds",
      "_blank"
    );
  };

  // ===================== LOAD DATA =====================
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token || !user) {
      navigate("/login");
      return;
    }

    fetchTransactions();
    fetchBalance();

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <div className="w-72 bg-black text-white p-8 hidden md:block">

        <h1 className="text-3xl font-bold mb-12">
          MyBank
        </h1>

        <div className="space-y-6">

          <Link to="/dashboard" className="flex items-center gap-3 text-lg">
  <FaWallet />
  <span>Dashboard</span>
</Link>

          <Link to="/transactions" className="flex items-center gap-3 text-lg">
  <FaMoneyBillWave />
  <span>Transactions</span>
</Link>

        </div>

        <button
          onClick={handleLogout}
          className="mt-20 flex items-center gap-3 bg-red-600 px-5 py-3 rounded-xl"
        >
          <FaSignOutAlt />

          Logout
        </button>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10">

        <div className="mb-10">

          <h2 className="text-4xl font-bold">
            Welcome Back
          </h2>

          <p className="text-gray-500 mt-2">
            {user?.fullname}
          </p>

          <p className="text-green-600 font-bold mt-1">
            {user?.role?.toUpperCase()}
          </p>

        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-r from-black to-gray-800 text-white rounded-3xl p-8 shadow-xl">

          <p className="text-gray-300">
            Available Balance
          </p>

          <h1 className="text-5xl font-bold mt-4">
            ${balance}
          </h1>

          <div className="mt-8">

            <p className="text-gray-400">
              Account Number
            </p>

            <h3 className="text-2xl mt-2 tracking-widest">
              {user?.account_number}
            </h3>

          </div>

        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">

          <button
            onClick={handleWithdraw}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl text-lg"
          >
            Withdraw Funds
          </button>

        </div>

        {/* Transactions */}
        <div className="mt-10 bg-white rounded-3xl p-6 shadow-lg">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Recent Transactions
            </h2>

          </div>

          <div className="space-y-4">

            {transactions.map((item) => (

              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-4"
              >

                <div>

                  <h3 className="font-bold text-lg">
                    {item.description}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {item.created_at}
                  </p>

                </div>

                <div>

                  <p
                    className={
                      item.type === "credit"
                        ? "text-green-600 font-bold text-lg"
                        : "text-red-600 font-bold text-lg"
                    }
                  >

                    {item.type === "credit" ? "+" : "-"}

                    ${item.amount}

                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}