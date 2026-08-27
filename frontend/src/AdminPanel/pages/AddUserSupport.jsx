import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import AddUserSupportForm from "../components/addUserSupportForm";


const AddUserSupport = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
       <AddUserSupportForm/>
      </div>
    </div>
  );
};

export default AddUserSupport;