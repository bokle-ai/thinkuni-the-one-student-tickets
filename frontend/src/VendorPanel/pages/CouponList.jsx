import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
import { Link } from "react-router-dom";
// import { useState } from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faUser, faTruck } from "@fortawesome/free-solid-svg-icons";

function CouponList() {
  const tableData = [
    {
      id: 1,
      product: "Career",
      category: "Careers",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$100",
      status: "Active",
      date: "2023-10-01",
    },
    {
      id: 2,
      product: "Counselling",
      category: "Counselling",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$150",
      status: "Disabled",
      date: "2023-10-02",
    },
    {
      id: 3,
      product: "Education",
      category: "Education",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$200",
      status: "Active",
      date: "2023-10-03",
    },

    {
      id: 4,
      product: "Entertainment",
      category: "Entertainment",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$180",
      status: "Active",
      date: "2023-10-04",
    },

    {
      id: 5,
      product: "Fashion",
      category: "Fashion",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$180",
      status: "Active",
      date: "2023-10-04",
    },

    {
      id: 6,
      product: "Food",
      category: "Food",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$180",
      status: "Active",
      date: "2023-10-04",
    },

    {
      id: 7,
      product: "Stays PG",
      category: "Stays-PG",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$180",
      status: "Active",
      date: "2023-10-04",
    },

    {
      id: 8,
      product: "Tours",
      category: "Tours",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$180",
      status: "Active",
      date: "2023-10-04",
    },

    {
      id: 9,
      product: "Resort",
      category: "Resort",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$180",
      status: "Active",
      date: "2023-10-04",
    },
  ];

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-background w-full">
        <Header />
        <Container>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold">Coupon List</h2>
              <p className="text-sm font-light text-[#4f5d77] my-3">
                Order Detail for Order Id: #2323
              </p>
            </div>
            <div className="flex gap-4">
              <button className="bg-[#425A8B] text-white px-4 py-2 rounded">
                Import
              </button>
              <button className="bg-[#425A8B] text-white px-4 py-2 rounded">
                Export
              </button>
              <button className="text-[#425A8B] px-4 py-2 rounded border-[#425A8B] border">
                Create New
              </button>
            </div>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-lg mt-5">
            <div className="flex justify-between items-center border-b pb-4">
              <select
                name="status"
                id="status-filter"
                className="form-control !w-1/4"
              >
                <option value="all">All Category</option>
                <option value="entertainment">Entertainment</option>
                <option value="food">Food</option>
              </select>
              <div className="flex gap-4 !w-1/2">
                <input
                  type="date"
                  className="form-control"
                  placeholder="Search"
                />
                <select
                  name="status"
                  id="status-filter"
                  className="form-control"
                >
                  <option value="all">Show All</option>
                  <option value="active">Active</option>
                  <option value="diables">Disabled</option>
                </select>
              </div>
            </div>

            <div className="bg-white flex gap-4 justify-between mt-5">
              <table className="w-full h-[fit-content]">
                <tbody>
                  {tableData.map((data) => (
                    <tr key={data.id}>
                      <td className="p-4 text-start text-[#4f5d77] text-sm flex items-center gap-4">
                        {data.productImage && (
                          <img
                            src={data.productImage}
                            alt={data.product}
                            className="object-cover"
                          />
                        )}
                        {data.product}
                      </td>
                      <td className="p-4 text-start text-[#4f5d77] text-sm">
                        {data.unitPrice}
                      </td>
                      <td className="p-4 text-start text-[#4f5d77] text-sm">
                        <span
                          className={`badge ${
                            data.status === "Active"
                              ? "bg-green-500"
                              : "bg-red-500"
                          } text-white px-2 py-1 rounded`}
                        >
                          {data.status}
                        </span>
                      </td>
                      <td className="p-4 text-start text-[#4f5d77] text-sm">
                        {data.date}
                      </td>
                      <td className="p-4 text-start text-[#4f5d77] text-sm flex gap-2">
                        <Link to={`/vendor/edit-coupon`}>
                          <button className="bg-[#425A8B] text-white px-4 py-2 rounded">
                            Edit
                          </button>
                        </Link>
                        <button className="text-[#425A8B] px-4 py-2 rounded border-[#425A8B] border">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default CouponList;
