import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";

const Settings = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 bg-gray-50 p-6 overflow-auto">
            <h2 className="text-2xl font-semibold mb-4">Admin Settings</h2>
        </main>
      </div>
    </div>
  );
};

export default Settings;
