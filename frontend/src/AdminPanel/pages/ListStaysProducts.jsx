import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import StaysList from "../components/StaysList";


const ListCareerProducts = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <StaysList />
      </div>
    </div>
  );
};

export default ListCareerProducts;
