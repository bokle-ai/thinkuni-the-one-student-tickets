import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import MainContent from "../components/Content";


const SuperAdminDashboard = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <MainContent />
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
