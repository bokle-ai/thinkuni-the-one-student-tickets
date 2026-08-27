import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import UpdateStays from "../components/UpdateStays";

const EditStaysProducts = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <UpdateStays />
      </div>
    </div>
  );
};

export default EditStaysProducts;
