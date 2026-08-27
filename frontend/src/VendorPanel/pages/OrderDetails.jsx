import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
// import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faPrint,
  faUser,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

function OrderDetails() {
  const tableData = [
    {
      id: 1,
      product: "Product A",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$100",
      quantity: 2,
      total: "$200",
    },
    {
      id: 2,
      product: "Product B",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$150",
      quantity: 1,
      total: "$150",
    },
    {
      id: 3,
      product: "Product C",
      productImage: "https://placehold.co/60x40",
      unitPrice: "$200",
      quantity: 3,
      total: "$600",
    },
  ];

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-background w-full">
        <Header />
        <Container>
          <h2 className="text-3xl font-bold">Order Details</h2>
          <p className="text-sm font-light text-[#4f5d77] my-3">
            Order Detail for Order Id: #2323
          </p>
          <div className="bg-white p-5 rounded-lg shadow-lg mt-5">
            <div className="flex justify-between items-center border-b pb-4">
              <div className="text-sm text-[#4f5d77]">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faCalendar} className="mr-2" />
                  <p>Wed, 12th October 2023</p>
                </div>
                <p className="text-[#adb5bd] my-2">Order Id : #2323</p>
              </div>
              <div className="flex gap-4 !w-2/5">
                <select
                  name="status"
                  id="status-filter"
                  className="form-control"
                >
                  <option value="">Change Status</option>
                  <option value="awaiting-payment">Awaiting Payment</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <button className="bg-[#425A8B] text-white px-4 py-2 rounded">
                  Save
                </button>
                <button className="bg-[#425A8B] text-white px-4 py-2 rounded">
                  <FontAwesomeIcon icon={faPrint} />
                </button>
              </div>
            </div>
            <div className="mt-5 p-8 flex gap-32 items-center">
              <div className="flex gap-4">
                <div className="p-4 bg-[#f7f8f9] flex items-center gap-4 rounded-full w-[fit-content] h-[fit-content]">
                  <FontAwesomeIcon icon={faUser} className="text-[#425A8B]" />
                </div>
                <div>
                  <h3 className="text-[#495057] mb-3 font-bold">Customer</h3>
                  <p className="text-[#4f5d77] text-sm my-2">John Doe</p>
                  <p className="text-[#4f5d77] text-sm my-2">
                    alex@example.com{" "}
                  </p>
                  <p className="text-[#4f5d77] text-sm my-2">
                    {" "}
                    +998 99 22123456{" "}
                  </p>
                  <p className="text-[#4f5d77] text-sm my-2 cursor-pointer">
                    {" "}
                    View profile
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-4 bg-[#f7f8f9] flex items-center gap-4 rounded-full w-[fit-content] h-[fit-content]">
                  <FontAwesomeIcon icon={faTruck} className="text-[#425A8B]" />
                </div>
                <div>
                  <h3 className="text-[#495057] mb-3 font-bold">Order Info</h3>
                  <p className="text-[#4f5d77] text-sm my-2">John Doe</p>
                  <p className="text-[#4f5d77] text-sm my-2">
                    alex@example.com{" "}
                  </p>
                  <p className="text-[#4f5d77] text-sm my-2">
                    {" "}
                    +998 99 22123456{" "}
                  </p>
                  <p className="text-[#4f5d77] text-sm my-2 cursor-pointer">
                    {" "}
                    Download Info
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white flex gap-4 justify-between mt-5">
              <div className="w-3/5">
                <table className="w-full h-[fit-content]">
                  <thead className="bg-[#f7f8f9] font-semibold  text-[#495058] text-sm">
                    <tr>
                      <th className="p-4 text-start">Product</th>
                      <th className="p-4 text-start">Unit Price</th>
                      <th className="p-4 text-start">Quantity</th>
                      <th className="p-4 text-start">Total</th>
                    </tr>
                  </thead>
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
                          {data.quantity}
                        </td>
                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                          {data.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-3 ml-auto w-[fit-content] text-sm text-[#4f5d77] flex flex-col gap-2 items-end">
                  <table>
                    <tbody>
                      <tr className="">
                        <td className="text-right py-1">SubTotal :</td>
                        <td className="pl-6 text-right">$1212</td>
                      </tr>
                      <tr>
                        <td className="text-right py-1">Shipping :</td>
                        <td className="pl-6 text-right">$1212</td>
                      </tr>
                      <tr>
                        <td className="text-right py-1">Total :</td>
                        <td className="pl-6 text-right font-bold text-lg">
                          $1212
                        </td>
                      </tr>
                      <tr>
                        <td className="text-right py-1">Status :</td>
                        <td className="pl-6 text-right">
                          <span className="bg-green-500 text-white px-2 py-1 rounded">
                            Payment Done
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="w-1/4 ">
                <div className="bg-[#f8f9fa] p-5 rounded-lg">
                  <h4 className="mt-2 mb-4 font-semibold">Payment Info</h4>
                  <p className="text-sm text-[#4f5d77] my-2">
                    Master Card **** **** 4768
                  </p>
                  <p className="text-sm text-[#4f5d77] my-2">
                    Business name: Grand Market LLC
                  </p>
                  <p className="text-sm text-[#4f5d77] my-2">
                    Phone: +1 (800) 555-154-52
                  </p>
                </div>

                <div className="mt-5">
                  <label htmlFor="notes">Notes</label>
                  <textarea
                    name="notes"
                    id="notes"
                    rows="5"
                    className="form-control my-2"
                  ></textarea>

                  <button className="bg-[#425A8B] text-white px-4 py-2 rounded mt-5">
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default OrderDetails;
