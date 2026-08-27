import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import EventList from "../components/listEventProducts";

const ListEventProducts = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <EventList />
      </div>
    </div>
  );
};

export default ListEventProducts;
