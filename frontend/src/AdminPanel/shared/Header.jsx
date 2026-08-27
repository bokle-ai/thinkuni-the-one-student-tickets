const Header = () => (
    <header className="w-full bg-white shadow h-16 flex items-center px-6 justify-between">
      <div className="flex items-center gap-2 text-xl font-semibold">
       THINKUNI
      </div>
      <div className="text-sm text-gray-600">Welcome, Admin</div>
      <div className="flex items-center gap-4">
        <button className="bg-[#ff7a00] text-white px-4 py-2 rounded">Logout</button>
        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded">Settings</button>
      </div>
    </header>
  );

  export default Header;