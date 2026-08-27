const MainContent = () => (
    <main className="flex-1 bg-gray-50 p-6 overflow-auto">
      <h2 className="text-2xl font-semibold mb-4">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">Total Users: 1,204</div>
        <div className="bg-white p-4 rounded shadow">Total Vendors: 187</div>
        <div className="bg-white p-4 rounded shadow">Pending Requests: 12</div>
      </div>
    </main>
);

export default MainContent;