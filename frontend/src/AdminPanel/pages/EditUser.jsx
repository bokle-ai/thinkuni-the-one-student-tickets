import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import EditUserForm from "../components/edituserForm";

const EditUser = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 bg-gray-50 p-6 overflow-auto">
            <EditUserForm/>
        </main>
      </div>
    </div>
  );
};

export default EditUser;