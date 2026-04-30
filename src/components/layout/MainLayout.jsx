const MainLayout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">
        <div className="p-6 text-xl font-bold">
          💰 Finance
        </div>

        <nav className="px-4 space-y-2">
          <button className="w-full text-left p-2 rounded-lg bg-gray-100 font-medium">
            Dashboard
          </button>

          <button className="w-full text-left p-2 rounded-lg hover:bg-gray-100 transition">
            Transactions
          </button>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        
        {/* Navbar */}
        <header className="bg-white border-b p-4 flex justify-between items-center">
          <h1 className="font-semibold text-lg">Dashboard</h1>
          <div className="text-sm text-gray-500">Sebastian</div>
        </header>

        {/* Content */}
        <main className="p-6 overflow-auto">
          {children}
        </main>

      </div>
    </div>
  );
};

export default MainLayout;