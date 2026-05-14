import { useEffect, useState } from "react";
import API from "../api/api";

export default function Profile() {

  const [user, setUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await API.get("users.php");

      const storedUser = JSON.parse(localStorage.getItem("user"));

      const current = res.data.find(
        (u) => u.id === storedUser.id
      );

      setUser(current);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Profile
      </h1>

      <div className="bg-white p-6 rounded shadow">

        <p><b>Full Name:</b> {user.fullname}</p>
        <p><b>Username:</b> {user.username}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Account Number:</b> {user.account_number}</p>
        <p><b>Balance:</b> {user.balance}</p>

      </div>

    </div>
  );
}