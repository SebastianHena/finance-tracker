import MainLayout from "../components/layout/MainLayout";
import Card from "../components/Card";
import TransactionTable from "../components/transaction/TransactionTable";
import TransactionForm from "../components/transaction/TransactionForm";
import { useState } from "react";


const Dashboard = () => {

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

    const [transactions, setTransactions] = useState(data);

    const handleAddTransaction = (newTransaction) => {
  setTransactions([...transactions, newTransaction]);
};

  return (
    <MainLayout>
      <div className="grid grid-cols-3 gap-6">
        
        <Card title="Blance" value="$2,500" color={"Balance"}/>
        <Card title="Ingresos" value="$4,000" color={"Ingresos"} />
        <Card title="Gastos" value="$1,500" color={"Gastos"} />
       
      </div>

      <div>
        <TransactionTable transactions={transactions} />
      </div>

      <div>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </div>

            
    </MainLayout>
  );
};

export default Dashboard;