import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Admin() {

    const navigate = useNavigate();

    const user = JSON.parse(
  localStorage.getItem("user")
);

  const [users, setUsers] = useState([]);

  useEffect(() => {

  const token = localStorage.getItem("token");

  if(!token){

    navigate("/login");

    return;
  }

  if(user?.role !== "admin"){

    navigate("/dashboard");

    return;
  }

  fetchUsers();

}, []);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    try {

      const response = await API.get("users.php");

      setUsers(response.data);

    } catch(error){

      console.log(error);

    }
  };

  const updateBalance = async (
  id,
  newBalance,
  description,
  amount,
  type
) => {

  try {

    await API.post(
      "update_balance.php",
      {
        user_id: id,
        balance: newBalance
      }
    );

    await API.post(
      "add_transaction.php",
      {
        user_id: id,
        description,
        amount,
        type
      }
    );

    alert("Updated Successfully");

    fetchUsers();

  } catch(error){

    console.log(error);

  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Admin Panel
      </h1>

      <p className="text-gray-500 mt-2">
  Administrator Access
</p>

      <div className="space-y-6">

        {users.map((user) => (

          <div
            key={user.id}
            className="bg-white p-6 rounded-2xl shadow"
          >

            <h2 className="text-2xl font-bold">
              {user.fullname}
            </h2>

            <p className="mt-2">
              Username: {user.username}
            </p>

            <p>
              Account Number: {user.account_number}
            </p>

            <p className="font-bold text-green-600 mt-2">
              Balance: ${user.balance}
            </p>

            <div className="mt-4 flex gap-3">

              <button
                onClick={() =>
  updateBalance(
    user.id,
    Number(user.balance) + 1000,
    "Admin Deposit",
    1000,
    "credit"
  )
}>
                + Add $1000
              </button>

              <button
               onClick={() =>
  updateBalance(
    user.id,
    Number(user.balance) - 500,
    "Admin Withdrawal",
    500,
    "debit"
  )
}
                className="bg-red-600 text-white px-5 py-2 rounded-xl"
              >
                - Remove $500
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}