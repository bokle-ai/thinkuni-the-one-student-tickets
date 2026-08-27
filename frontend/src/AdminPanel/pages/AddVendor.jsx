import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import AddVendorForm from "../components/addVendorForm";

const AddVendorPage = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 bg-gray-50 p-6 overflow-auto">
          <h2 className="text-2xl font-semibold mb-6">Add Vendor</h2>
          <AddVendorForm />
        </main>
      </div>
    </div>
  );
};

export default AddVendorPage;
