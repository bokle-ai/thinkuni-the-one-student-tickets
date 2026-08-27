import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import UserTable from "../components/listUser";
const ListUser = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
            <UserTable/>
      </div>
    </div>
  );
};

export default ListUser;
