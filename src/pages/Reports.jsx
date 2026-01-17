import React, { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";

const Reports = () => {
  const { transactions, convertAmount, currency, removeTransaction } = useContext(FinanceContext);
  const [filter, setFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const filteredTransactions = transactions.filter(t => {
    const tTimestamp = new Date(`${t.date}T${t.time}`).getTime();
    const from = fromDate ? new Date(fromDate).setHours(0,0,0,0) : null;
    const to = toDate ? new Date(toDate).setHours(23,59,59,999) : null;

    const typeMatch = filter === "all" ? true : t.type === filter;
    const fromMatch = from ? tTimestamp >= from : true;
    const toMatch = to ? tTimestamp <= to : true;

    return typeMatch && fromMatch && toMatch;
  });

  const downloadCSV = () => {
    const csv = [
      ["Description", "Type", "Amount", "Date & Time"],
      ...filteredTransactions.map(t => [t.description, t.type, convertAmount(t.amount), `${t.date} ${t.time}`])
    ].map(e => e.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 flex flex-col items-center min-h-screen bg-transparent">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Reports</h1>

      {/* Filter buttons */}
      <div className="flex gap-3 mb-4">
        <button onClick={() => setFilter("all")} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 transition">All</button>
        <button onClick={() => setFilter("income")} className="px-4 py-2 rounded bg-green-200 hover:bg-green-300 transition">Income</button>
        <button onClick={() => setFilter("expense")} className="px-4 py-2 rounded bg-red-200 hover:bg-red-300 transition">Expense</button>
      </div>

      {/* Date filters */}
      <div className="flex gap-3 mb-6 items-center">
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="border px-3 py-2 rounded bg-gray-50 text-black focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
        />
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="border px-3 py-2 rounded bg-gray-50 text-black focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
        />
        <button
          onClick={() => { setFromDate(""); setToDate(""); }}
          className="bg-gray-500 text-white px-3 py-2 rounded hover:bg-gray-600 transition"
        >
          Reset
        </button>
      </div>

      {/* Download CSV */}
      <button
        onClick={downloadCSV}
        className="mb-6 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-2 rounded-lg shadow hover:scale-105 transition-transform"
      >
        Download CSV
      </button>

      {/* Transactions Table */}
      <div
        className="
          overflow-x-auto w-full max-w-5xl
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
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Date & Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions
              .sort((a,b)=> new Date(b.date+'T'+b.time) - new Date(a.date+'T'+a.time))
              .map(t => (
              <tr key={t.id}>
                <td>{t.description}</td>
                <td className="capitalize">{t.type}</td>
                <td>{convertAmount(t.amount)} {currency}</td>
                <td>{t.date} {t.time}</td>
                <td>
                  <button
                    onClick={() => removeTransaction(t.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
