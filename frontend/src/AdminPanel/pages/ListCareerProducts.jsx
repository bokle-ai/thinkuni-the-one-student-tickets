import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import CareerList from "../components/CareerList";


const ListCareerProducts = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <CareerList />
      </div>
    </div>
  );
};

export default ListCareerProducts;
