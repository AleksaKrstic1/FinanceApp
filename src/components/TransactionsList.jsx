import React from "react";

const TransactionsList = ({ transactions, removeTransaction, convertAmount, currency }) => {
  return (
    <table className="table-auto border-collapse border border-gray-300 w-full mt-4 text-center">
      <thead className="bg-gray-200 dark:bg-gray-700">
        <tr>
          <th className="border px-4 py-2">Description</th>
          <th className="border px-4 py-2">Type</th>
          <th className="border px-4 py-2">Amount</th>
          <th className="border px-4 py-2">Date & Time</th>
          <th className="border px-4 py-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map(t=>(
          <tr key={t.id} className="hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200">
            <td className="border px-4 py-2">{t.description}</td>
            <td className="border px-4 py-2 capitalize">{t.type}</td>
            <td className="border px-4 py-2">{convertAmount(t.amount)} {currency}</td>
            <td className="border px-4 py-2">{t.date} {t.time}</td>
            <td className="border px-4 py-2">
              <button onClick={()=>removeTransaction(t.id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition-all duration-200">
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TransactionsList;
