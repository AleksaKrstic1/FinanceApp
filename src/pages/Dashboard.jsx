import React, { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import Cards from "../components/Cards";
import TransactionsList from "../components/TransactionsList";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { ThemeContext } from "../context/themeContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const lightBackground = "#FDF6F0";

const Dashboard = () => {
  const {
    transactions,
    currency,
    setCurrency,
    convertAmount,
    removeTransaction
  } = useContext(FinanceContext);

  const { darkMode } = useContext(ThemeContext);
  const [filter, setFilter] = useState("all");

  const filteredTransactions = transactions.filter(t =>
    filter === "all" ? true : t.type === filter
  );

  const chartData = {
    labels: filteredTransactions.map(t => t.description),
    datasets: [
      {
        label: "Income",
        data: filteredTransactions.map(t =>
          t.type === "income" ? convertAmount(t.amount) : 0
        ),
        borderColor: "#16a34a",
        backgroundColor: "rgba(22,163,74,0.25)",
        tension: 0.4
      },
      {
        label: "Expense",
        data: filteredTransactions.map(t =>
          t.type === "expense" ? convertAmount(t.amount) : 0
        ),
        borderColor: "#dc2626",
        backgroundColor: "rgba(220,38,38,0.25)",
        tension: 0.4
      }
    ]
  };

  return (
    <div
      className="p-6 min-h-screen"
      style={{ backgroundColor: darkMode ? undefined : lightBackground }}
    >
      {/* Filter */}
      <div className="flex gap-2 justify-center mb-4">
        <button onClick={() => setFilter("all")} className="px-3 py-1 rounded bg-gray-200">
          All
        </button>
        <button onClick={() => setFilter("income")} className="px-3 py-1 rounded bg-green-200">
          Income
        </button>
        <button onClick={() => setFilter("expense")} className="px-3 py-1 rounded bg-red-200">
          Expense
        </button>
      </div>

      {/* Cards */}
      <Cards />

      <div className="flex flex-col lg:flex-row gap-4 mb-4">
        {/* Chart */}
        <div
          className="flex-1 p-4 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
          style={{ backgroundColor: darkMode ? undefined : "#EDEDED" }}
        >
          <h2 className="text-lg font-semibold text-center mb-2 text-black">
            Income vs Expense
          </h2>
          <div className="h-48">
            <Line data={chartData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Transactions Table – svetla, tekst uvek crn */}
        <div
          className="
            flex-1 p-4 rounded-2xl overflow-x-auto
            bg-white text-black

            [&_table]:w-full
            [&_table]:border-collapse

            [&_thead]:bg-gray-100
            [&_thead]:text-black
            [&_thead_th]:bg-gray-200
            [&_thead_th]:font-semibold
            [&_thead_th]:px-4
            [&_thead_th]:py-2
            [&_thead_th]:text-left

            [&_tbody_td]:px-4
            [&_tbody_td]:py-2
            [&_tbody_td]:text-black

            [&_tbody_tr]:transition-colors
            [&_tbody_tr:hover]:bg-gray-200
            [&_tbody_tr:hover]:text-black
          "
        >
          <TransactionsList
            transactions={filteredTransactions}
            removeTransaction={removeTransaction}
            convertAmount={convertAmount}
            currency={currency}
          />
        </div>
      </div>

      {/* Currency Buttons */}
      <div className="flex gap-2 justify-center mt-4">
        <button
          onClick={() => setCurrency("RSD")}
          className={`px-4 py-1 rounded ${currency === "RSD" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          RSD
        </button>
        <button
          onClick={() => setCurrency("EUR")}
          className={`px-4 py-1 rounded ${currency === "EUR" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          EUR
        </button>
        <button
          onClick={() => setCurrency("USD")}
          className={`px-4 py-1 rounded ${currency === "USD" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          USD
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
