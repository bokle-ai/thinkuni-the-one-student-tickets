import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import EditUserSupportForm from "../components/editUserSupportForm";

const EditUserSupport = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <EditUserSupportForm />
      </div>
    </div>
  );
};

export default EditUserSupport;