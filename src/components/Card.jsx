const Card = ({ title, value, color }) => {

    const colorClasses = {
        Ingresos: "text-green-500",
        Gastos: "text-red-500",
        Balance: "",
    };


  return (
    <div className="bg-white p-4 rounded-xl shadow">
      {title && <h3 className="text-gray-500 text-lg font-semibold mb-2">{title}</h3>}
      {value && <p className={`text-2xl font-bold ${colorClasses[color]}`}>{value}</p>}

    </div>
  );
};

export default Card;