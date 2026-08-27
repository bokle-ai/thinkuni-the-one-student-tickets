import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import ViewVendorLeadsTable from "../components/viewVendorLead";

const ViewVendorLeads = () => {

    return(
        <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <ViewVendorLeadsTable />

      </div>
    </div>
    )
};

export default ViewVendorLeads;