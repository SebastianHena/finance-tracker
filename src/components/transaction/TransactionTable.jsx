import { useState } from "react";

const TransactionTable = () => {
  const data = [
    {
      id: 1,
      name: "Netflix",
      amount: 15.99,
      date: "2024-06-01",
      category: "Entertainment",
      type: "expense"
    },
    {
      id: 2,
      name: "Spotify",
      amount: 9.99,
      date: "2024-06-02",
      category: "Entertainment",
      type: "expense"
    },
    {
      id: 3,
      name: "Salario",
      amount: 2000.00,
      date: "2024-06-02",
      category: "Basic",
      type: "income"
    }
  ];

  const [transactions] = useState(data);

  const colorClasses = {
    income: "text-green-500",
    expense: "text-red-500"
  };

  const signo = {
    income: "+",
    expense: "-"
  };

  return (
    <table className="w-full bg-white shadow-md rounded-lg mt-4">
      <thead>
        <tr>
          <th className="p-2 text-left">Fecha</th>
          <th className="p-2 text-left">Nombre</th>
                <th className="p-2 text-left">Monto</th>
                <th className="p-2 text-left">Categoría</th>
                <th className="p-2 text-left">Tipo</th>
            </tr>
        </thead>

        <tbody>
            {transactions.map((transaction) => (
            <tr key={transaction.id}>
                <td className="p-2 border-b">{transaction.date}</td>
                <td className="p-2 border-b">{transaction.name}</td>
                <td className={`p-4 border-b ${colorClasses[transaction.type]}`}>
                {signo[transaction.type]}
                ${transaction.amount.toFixed(2)}
                </td>
                <td className="p-2 border-b">{transaction.category}</td>
                <td className="p-2 border-b">{transaction.type === "income" ? "Ingreso" : "Gasto"}</td>
            </tr>
            ))}
        </tbody>

        </table>
  );
};


export default TransactionTable;