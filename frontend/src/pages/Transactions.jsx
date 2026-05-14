import { useEffect, useState } from "react";
import API from "../api/api";

export default function Transactions() {

  const [transactions, setTransactions] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchTransactions = async () => {
    try {
      const userId = user?.id || user?.user_id;

      const res = await API.get(
        `transactions.php?user_id=${userId}`
      );

      setTransactions(res.data || []);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        All Transactions
      </h1>

      {transactions.length === 0 ? (
        <p>No transactions found</p>
      ) : (
        transactions.map((item) => (
          <div key={item.id} className="border p-4 mb-3 rounded">

            <h3 className="font-bold">{item.description}</h3>

            <p>{item.type}</p>

            <p className={item.type === "credit" ? "text-green-600" : "text-red-600"}>
              {item.type === "credit" ? "+" : "-"}${item.amount}
            </p>

          </div>
        ))
      )}

    </div>
  );
}