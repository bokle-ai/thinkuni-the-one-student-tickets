import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import UserSupportTable from "../components/listUserSupport";

const ListUserSupport = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <UserSupportTable/>
      </div>
    </div>
  );
};

export default ListUserSupport;