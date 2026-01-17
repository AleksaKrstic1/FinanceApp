import React, { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const AddTransaction = () => {
  const { addTransaction } = useContext(FinanceContext);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) {
      toast.error("Please fill in all fields!");
      return;
    }

    const now = new Date();
    const date = now.toISOString().slice(0,10); // YYYY-MM-DD
    const time = now.toTimeString().slice(0,5); // HH:MM

    addTransaction({
      id: Date.now(),
      description,
      amount: Number(amount),
      type,
      date,
      time
    });

    toast.success("Transaction added successfully!");
    setDescription("");
    setAmount("");
    setType("income");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div>
        <label>Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label>Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label>Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 w-full rounded"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Add Transaction
      </button>
    </form>
  );
};

export default AddTransaction;
