import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import EditVendorForm from "../components/editvendorForm";

const EditVendor = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 bg-gray-50 p-6 overflow-auto">
          <EditVendorForm />
        </main>
      </div>
    </div>
  );
};

export default EditVendor;
