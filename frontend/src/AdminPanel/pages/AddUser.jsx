import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import AddUserForm from "../components/addUserForm";

const AddUser = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 bg-gray-50 p-6 overflow-auto">
            <h2 className="text-2xl font-semibold mb-4">Add User</h2>
            <AddUserForm/>
        </main>
      </div>
    </div>
  );
};

export default AddUser;