import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import UpdateCareer from "../components/UpdateCareers";

const EditCareerProduct = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <UpdateCareer />
      </div>
    </div>
  );
};

export default EditCareerProduct;
