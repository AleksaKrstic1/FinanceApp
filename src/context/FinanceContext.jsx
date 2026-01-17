import React, { createContext, useState, useEffect } from "react";

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [currency, setCurrency] = useState("RSD"); // RSD, EUR, USD
  const exchangeRates = {
    EUR: 117, // 1 EUR = 117 RSD
    USD: 110, // 1 USD = 110 RSD
    RSD: 1
  };

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    const timestamp = new Date();
    setTransactions(prev => [
      ...prev,
      {
        ...transaction,
        id: Date.now(),
        date: timestamp.toLocaleDateString("en-CA"), // yyyy-mm-dd
        time: timestamp.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  };

  const removeTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const convertAmount = (amount) => {
    const rate = exchangeRates[currency];
    return currency === "RSD" ? amount : (amount / rate).toFixed(2);
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      addTransaction,
      removeTransaction,
      currency,
      setCurrency,
      convertAmount
    }}>
      {children}
    </FinanceContext.Provider>
  );
};
