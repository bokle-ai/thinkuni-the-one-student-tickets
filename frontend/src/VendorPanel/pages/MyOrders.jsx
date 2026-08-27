import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
import { useState } from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function MyOrders() {
  const tableData = [
    {
      id: 1,
      customerName: "John Doe",
      price: "$100",
      status: "Active",
      date: "2023-10-01",
    },
    {
      id: 2,
      customerName: "Jane Smith",
      price: "$200",
      status: "Disabled",
      date: "2023-10-02",
    },
    {
      id: 3,
      customerName: "Sam Johnson",
      price: "$150",
      status: "Active",
      date: "2023-10-03",
    },
  ];
  const [openMenuId, setOpenMenuId] = useState(null);

  const handleMenuToggle = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-background w-full">
        <Header />
        <Container>
          <h2 className="text-3xl font-bold">My Orders</h2>
          <div className="bg-white p-5 rounded-lg shadow-lg mt-5 flex gap-4">
            <div className="w-3/4">
              <div className="flex justify-between items-center border-b pb-4">
                <input
                  type="text"
                  className="form-control !w-1/4"
                  placeholder="Search"
                />
                <div className="flex gap-4 !w-1/2">
                  <select
                    name="status"
                    id="status-filter"
                    className="form-control"
                  >
                    <option value="all">Show All</option>
                    <option value="active">Active</option>
                    <option value="diables">Disabled</option>
                  </select>
                  <select name="show" id="show-filter" className="form-control">
                    <option value="20">Show 20</option>
                    <option value="40">Show 40</option>
                    <option value="60">Show 60</option>
                  </select>
                </div>
              </div>
              <div className="mt-5">
                <table className="w-full">
                  <thead className="bg-[#f7f8f9] font-semibold  text-[#495058] text-sm">
                    <tr>
                      <th className="p-4 text-start">ID</th>
                      <th className="p-4 text-start">Customer Name</th>
                      <th className="p-4 text-start">Price</th>
                      <th className="p-4 text-start">Status</th>
                      <th className="p-4 text-start">Date</th>
                      <th className="p-4 text-start">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((data) => (
                      <tr key={data.id}>
                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                          {data.id}
                        </td>
                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                          {data.customerName}
                        </td>
                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                          {data.price}
                        </td>
                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                          {data.status}
                        </td>
                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                          {data.date}
                        </td>
                        <td className="p-4 text-start text-[#4f5d77] text-sm flex gap-2 relative">
                          <button className="bg-white hover:bg-[#425A8B] text-black hover:text-white px-2 py-1 rounded border-[#425A8B] border hover:border-white text-xs">
                            Details
                          </button>
                          <button
                            className="bg-white hover:bg-[#425A8B] text-black hover:text-white px-2 py-1 rounded border-[#425A8B] border hover:border-white text-xs"
                            onClick={() => handleMenuToggle(data.id)}
                          >
                            ...
                          </button>
                          {openMenuId === data.id && (
                            <ul className="absolute top-0 -right-[30px] bg-white shadow-lg rounded-lg py-2 w-24 z-10">
                              <li className="hover:bg-gray-100 px-4 py-2 cursor-pointer">
                                <a href="#">Edit</a>
                              </li>
                              <li className="hover:bg-gray-100 px-4 py-2 cursor-pointer">
                                <a href="#">Delete</a>
                              </li>
                            </ul>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <aside id="details-container" className="w-1/4 p-5 rounded-lg">
              <div className="box bg-light" style={{ minHeight: "80%" }}>
                <h6 className="text-[#495057] text-sm font-semibold my-4">
                  Filter By
                </h6>
                <div className="my-4">
                  <label htmlFor="filterId" className="text-sm font-light">
                    Order ID
                  </label>
                  <input
                    type="text"
                    id="filterId"
                    className="form-control mt-2"
                  />
                </div>
                <div className="my-4">
                  <label htmlFor="filterName" className="text-sm font-light">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    id="filterName"
                    className="form-control mt-2"
                  />
                </div>
                <div className="my-4">
                  <label htmlFor="filterPrice" className="text-sm font-light">
                    Price
                  </label>
                  <input
                    type="text"
                    id="filterPrice"
                    className="form-control mt-2"
                  />
                </div>
                <div className="my-4">
                  <label htmlFor="filterStatus" className="text-sm font-light">
                    Status
                  </label>
                  <select
                    name="status"
                    id="filterStatus"
                    className="form-control mt-2"
                  >
                    <option value="all">Show All</option>
                    <option value="active">Active</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </div>
                <div className="my-4">
                  <label htmlFor="filterDate" className="text-sm font-light">
                    Date
                  </label>
                  <input
                    type="date"
                    id="filterDate"
                    className="form-control mt-2"
                  />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default MyOrders;
