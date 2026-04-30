import { categories } from "../../utils/categories";

const TransactionForm = ({ onAddTransaction }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const transaction = {
      id: Date.now(),
      date: formData.get('date'),
      name: formData.get('name'),
      amount: parseFloat(formData.get('amount')),
      category: formData.get('category'),
      type: formData.get('type'),
    };

    onAddTransaction(transaction);
    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-4">
      <div className="mb-4">
        <label className="block text-gray-700">Fecha</label>
        <input
          type="date"
          name="date"
          required
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Nombre</label>
        <input
          type="text"
          name="name"
          required
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Monto</label>
        <input
          type="number"
          name="amount"
          step="0.01"
          required
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Categoría</label>
        <select name="category" required className="w-full px-3 py-2 border rounded">
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Tipo</label>
        <select name="type" required className="w-full px-3 py-2 border rounded">
          <option value="income">Ingreso</option>
          <option value="expense">Gasto</option>
        </select>
      </div>
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Agregar Transacción
      </button>
    </form>
  );
};

export default TransactionForm;