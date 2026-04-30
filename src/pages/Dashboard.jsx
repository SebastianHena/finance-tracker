import MainLayout from "../components/layout/MainLayout";
import Card from "../components/Card";
import TransactionTable from "../components/transaction/TransactionTable";
import TransactionForm from "../components/transaction/TransactionForm";


const Dashboard = () => {

  return (
    <MainLayout>
      <div className="grid grid-cols-3 gap-6">
        
        <Card title="Blance" value="$2,500" color={"Balance"}/>
        <Card title="Ingresos" value="$4,000" color={"Ingresos"} />
        <Card title="Gastos" value="$1,500" color={"Gastos"} />
       
      </div>

      <div>
        <TransactionTable />
      </div>

      <div>
        <TransactionForm onSubmit={(transaction) => console.log(transaction)} />
      </div>

            
    </MainLayout>
  );
};

export default Dashboard;