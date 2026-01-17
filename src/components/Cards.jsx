import React, { useContext, useEffect, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";

const Cards = () => {
  const { transactions, convertAmount, currency } = useContext(FinanceContext);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const inc = transactions
      .filter(t => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);

    const exp = transactions
      .filter(t => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);

    setIncome(inc);
    setExpense(exp);
    setBalance(inc - exp);
  }, [transactions]);

  const baseCard =
    "flex-1 p-6 rounded-xl shadow-lg backdrop-blur-md border transition transform hover:scale-105 hover:shadow-2xl text-center";

  return (
    <div className="flex gap-6 mb-6">
      {/* BALANCE */}
      <div className={`${baseCard} bg-blue-100/40 dark:bg-blue-700/30 border-blue-300/40`}>
        <p className="text-blue-700 dark:text-blue-200">Balance</p>
        <p className="text-3xl font-bold text-blue-800 dark:text-blue-100">
          {convertAmount(balance)} {currency}
        </p>
      </div>

      {/* INCOME */}
      <div className={`${baseCard} bg-green-100/40 dark:bg-green-700/30 border-green-300/40`}>
        <p className="text-green-700 dark:text-green-200">Income</p>
        <p className="text-3xl font-bold text-green-800 dark:text-green-100">
          {convertAmount(income)} {currency}
        </p>
      </div>

      {/* EXPENSE */}
      <div className={`${baseCard} bg-red-100/40 dark:bg-red-700/30 border-red-300/40`}>
        <p className="text-red-700 dark:text-red-200">Expense</p>
        <p className="text-3xl font-bold text-red-800 dark:text-red-100">
          {convertAmount(expense)} {currency}
        </p>
      </div>
    </div>
  );
};

export default Cards;
