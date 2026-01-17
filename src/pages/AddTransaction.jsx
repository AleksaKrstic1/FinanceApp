import React, { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import { toast } from "react-toastify";

const AddTransaction = () => {
  const { addTransaction } = useContext(FinanceContext);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description || !amount) {
      toast.error("Please fill all fields!");
      return;
    }

    const dateObj = new Date();
    const date = dateObj.toISOString().split("T")[0];
    const time = dateObj.toTimeString().split(" ")[0].slice(0, 5);

    addTransaction({
      id: Date.now(),
      description,
      amount: Number(amount),
      type,
      date,
      time
    });

    toast.success("Transaction added!");
    setDescription("");
    setAmount("");
    setType("income");
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-6">
      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-md p-8 rounded-2xl shadow-2xl space-y-6
          bg-white
          dark:bg-gray-800
        "
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100">
          Add Transaction
        </h2>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <label className="text-gray-700 dark:text-gray-200">
            Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            className="
              rounded-lg px-3 py-2 border transition
              bg-gray-50 text-gray-900
              focus:ring-2 focus:ring-blue-400 focus:outline-none

              dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600
              dark:focus:ring-blue-500
            "
          />
        </div>

        {/* Amount */}
        <div className="flex flex-col gap-2">
          <label className="text-gray-700 dark:text-gray-200">
            Amount
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="
              rounded-lg px-3 py-2 border transition
              bg-gray-50 text-gray-900
              focus:ring-2 focus:ring-green-400 focus:outline-none

              dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600
              dark:focus:ring-green-500
            "
          />
        </div>

        {/* Type */}
        <div className="flex flex-col gap-2">
          <label className="text-gray-700 dark:text-gray-200">
            Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="
              rounded-lg px-3 py-2 border transition
              bg-gray-50 text-gray-900
              focus:ring-2 focus:ring-purple-400 focus:outline-none

              dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600
              dark:focus:ring-purple-500
            "
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="
            w-full py-2 rounded-lg font-semibold text-white
            bg-gradient-to-r from-blue-500 to-purple-600
            hover:from-purple-600 hover:to-blue-500
            shadow-lg hover:scale-105 transition-transform
          "
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
