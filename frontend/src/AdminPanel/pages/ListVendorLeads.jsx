import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";

import VendorLeadTable from "../components/listVendorLeads";

const ListVendorLeads = () => {

    return(
        <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <VendorLeadTable />
      </div>
    </div>
    )
};

export default ListVendorLeads;