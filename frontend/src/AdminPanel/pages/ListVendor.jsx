import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import VendorTable from "../components/listvendor"; 

const ListVendor = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <VendorTable /> 
      </div>
    </div>
  );
};

export default ListVendor;
