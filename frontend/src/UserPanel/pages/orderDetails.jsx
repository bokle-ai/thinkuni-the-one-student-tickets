

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faPrint,
  faCreditCard,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

import Header from "../shared/Header";
import Footer from "../shared/Footer";
import { Link } from "react-router-dom";

function UserOrderDetails() {
  const tableData = [
    {
      id: 1,
      product: "Product A",
      productImage: "https://placehold.co/100x80",
      unitPrice: "$100",
      quantity: 2,
      total: "$200",
    },
    {
      id: 2,
      product: "Product B",
      productImage: "https://placehold.co/100x80",
      unitPrice: "$150",
      quantity: 1,
      total: "$150",
    },
    {
      id: 3,
      product: "Product C",
      productImage: "https://placehold.co/100x80",
      unitPrice: "$200",
      quantity: 3,
      total: "$600",
    },
  ];

  return (
    <>
      <Header />
      <div className="container w-[90%] md:w-[80%] mx-auto mt-10 mb-10 px-4">
        <p className="text-xl md:text-xl font-bold text-center">Order Detail for Order Id: #2323</p>

        <div className="bg-white p-5 rounded-lg shadow-lg mt-5">
          {/* Order Header */}
          <div className="flex flex-wrap justify-between items-center border-b pb-4">
            <div className="text-sm">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCalendar} className="mr-2" />
                <p>Wed, 12th October 2023</p>
              </div>
              <p className="text-[#adb5bd] my-2">Order Id : #2323</p>
            </div>
            <div className="text-center text-[#34C759] font-bold text-sm md:text-base">
              Completed
            </div>
          </div>

          {/* Order Details Section */}
          <div className="mt-5 p-6 flex flex-wrap justify-between gap-6">
            {/* Order Info */}
            <div className="flex items-center gap-4 w-full md:w-[30%]">
              <div className="p-4 bg-[#f7f8f9] flex items-center rounded-full">
                <FontAwesomeIcon icon={faPrint} className="text-[#fe7a00]" />
              </div>
              <div>
                <h3 className="mb-2 font-bold">Order Info</h3>
                <p className="text-sm">John Doe</p>
                <p className="text-sm">alex@example.com</p>
                <p className="text-sm">+998 99 22123456</p>
              </div>
            </div>

            {/* Address Info */}
            <div className="flex items-center gap-4 w-full md:w-[30%]">
              <div className="p-4 bg-[#f7f8f9] flex items-center rounded-full">
                <FontAwesomeIcon icon={faTruck} className="text-[#fe7a00]" />
              </div>
              <div>
                <h3 className="mb-2 font-bold">Address Info</h3>
                <p className="text-sm">No. 220, First cross street</p>
                <p className="text-sm">Sundaram Pillai Nagar</p>
                <p className="text-sm">Tondiarpet - 600081</p>
              </div>
            </div>

            {/* Payment Info */}
            <div className="flex items-center gap-4 w-full md:w-[30%]">
              <div className="p-4 bg-[#f7f8f9] flex items-center rounded-full">
                <FontAwesomeIcon icon={faCreditCard} className="text-[#fe7a00]" />
              </div>
              <div>
                <h3 className="mb-2 font-bold">Payment Info</h3>
                <p className="text-sm">Id: #2323jcidg8097</p>
                <p className="text-sm">Time: 12:00 pm</p>
                <p className="text-sm">Mode of Payment: COD</p>
              </div>
            </div>
          </div>

          {/* Order Table for Large Screens */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full mt-5 border-collapse">
              <thead className="bg-[#f7f8f9] font-semibold text-[#fe7a00] text-sm">
                <tr>
                  <th className="p-4 text-start">Product</th>
                  <th className="p-4 text-start">Unit Price</th>
                  <th className="p-4 text-start">Quantity</th>
                  <th className="p-4 text-start">Total</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((data) => (
                  <tr key={data.id} className="border-b">
                    <td className="p-4 text-start text-sm flex items-center gap-4">
                      <img src={data.productImage} alt={data.product} className="w-12 h-8" />
                      {data.product}
                    </td>
                    <td className="p-4 text-start text-sm">{data.unitPrice}</td>
                    <td className="p-4 text-start text-sm">{data.quantity}</td>
                    <td className="p-4 text-start text-sm">{data.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Product Cards for Small Screens */}
          <div className="md:hidden flex flex-col gap-4 mt-5">
            {tableData.map((data) => (
              <div key={data.id} className="p-4 border rounded-lg shadow-md flex items-center gap-4 bg-[#f7f8f9]">
                <img src={data.productImage} alt={data.product} className="w-20 h-14 object-cover rounded" />
                <div>
                  <h3 className="font-bold text-md">{data.product}</h3>
                  <p className="text-sm">Price: {data.unitPrice}</p>
                  <p className="text-sm">Quantity: {data.quantity}</p>
                  <p className="text-sm font-semibold">Total: {data.total}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="mt-5 p-4 bg-[#f7f8f9] rounded-lg">
            <h3 className="text-lg font-bold mb-3">Order Summary</h3>
            <div className="flex justify-between text-sm">
              <p>Subtotal:</p>
              <p>$1212</p>
            </div>
            <div className="flex justify-between text-sm my-2">
              <p>Shipping:</p>
              <p>$50</p>
            </div>
            <div className="flex justify-between text-sm font-bold text-[#FE7A00]">
              <p>Total:</p>
              <p>$1262</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default UserOrderDetails;


