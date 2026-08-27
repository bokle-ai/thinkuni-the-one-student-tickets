import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import UpdateEvent from "../components/updateEvent";

const EditEventProduct = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <UpdateEvent />
      </div>
    </div>
  );
};

export default EditEventProduct;
