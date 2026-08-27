import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Transactions() {
  const tableData = [
    {
      transactionID: "1",
      paidAmount: 200,
      method: "MasterCard",
      transactionDate: "2023-10-01 10:00",
    },
    {
      transactionID: "2",
      paidAmount: 150,
      method: "Visa",
      transactionDate: "2023-10-01 11:00",
    },
    {
      transactionID: "3",
      paidAmount: 200,
      method: "Paypal",
      transactionDate: "2023-10-01 12:00",
    },
    {
      transactionID: "4",
      paidAmount: 180,
      method: "MasterCard",
      transactionDate: "2023-10-01 13:00",
    },
  ];
  return (
    <div className="flex">
      <SideBar />
      <div className="bg-background w-full">
        <Header />
        <Container>
          <h2 className="text-3xl font-bold">Transactions</h2>
          <div className="bg-white p-5 rounded-lg shadow-lg mt-5 flex gap-4">
            <div className="w-3/4">
              <div className="flex justify-between items-center border-b pb-4">
                <input
                  type="text"
                  className="form-control !w-2/5"
                  placeholder="Search"
                />
                <select
                  name="method"
                  id="method-filter"
                  className="form-control !w-1/4"
                >
                  <option value="all">All Method</option>
                  <option value="mastercard">MasterCard</option>
                  <option value="visa">Visa</option>
                  <option value="paypal">Paypal</option>
                </select>
              </div>
              <div className="mt-5">
                <table className="w-full">
                  <thead className="bg-[#f7f8f9] font-semibold  text-[#495058] text-sm">
                    <tr>
                      <th className="p-4 text-start">Transaction ID</th>
                      <th className="p-4 text-start">Paid Amount</th>
                      <th className="p-4 text-start">Method</th>
                      <th className="p-4 text-start">Transaction Date</th>
                      <th className="p-4 text-start">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((data, index) => (
                      <tr key={index}>
                        <td className="p-4 text-start text-sm">
                          {data.transactionID}
                        </td>
                        <td className="p-4 text-start text-sm">
                          {data.paidAmount}
                        </td>
                        <td className="p-4 text-start text-sm flex items-center">
                          <img
                            src={`https://placehold.co/50x25.png?text=${data.method}`}
                            alt={data.method}
                            className="mr-2"
                          />
                          {data.method}
                        </td>
                        <td className="p-4 text-start text-sm">
                          {data.transactionDate}
                        </td>
                        <td className="p-4 text-start text-sm">
                          <button className="btn bg-white hover:bg-[#425A8B] text-black hover:text-white px-2 py-1 rounded border-[#425A8B] border hover:border-white text-xs">
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <aside
              id="details-container"
              className="w-1/4 bg-[#f8f9fa] p-5 rounded-lg"
            >
              <div className="box bg-light" style={{ minHeight: "80%" }}>
                <h6 className="text-[#495057] text-sm font-semibold  my-3">
                  Transaction Details
                </h6>
                <hr />
                <h6 className="text-[#495057] text-sm font-semibold mt-3">
                  Suplier:
                </h6>
                <p className="text-sm text-[#4f5d77]">TemplateMount</p>
                <br />
                <h6 className="text-[#495057] text-sm font-semibold mt-3">
                  Date:
                </h6>
                <p className="text-sm text-[#4f5d77]">December 19th, 2022</p>
                <br />
                <h6 className="text-[#495057] text-sm font-semibold mt-3">
                  Billing address
                </h6>
                <p className="text-sm text-[#4f5d77]">
                  1901 Thornridge Cir. Shiloh, Hawaii 81063
                </p>
                <br />
                <h6 className="text-[#495057] text-sm font-semibold mt-3">
                  VAT ID:
                </h6>
                <p className="text-sm text-[#4f5d77]">54741654160</p>
                <br />
                <h6 className="text-[#495057] text-sm font-semibold mt-3">
                  Email:
                </h6>
                <p className="text-sm text-[#4f5d77]">support@example.com</p>
                <br />
                <h6 className="text-[#495057] text-sm font-semibold mt-3">
                  Item purchased:
                </h6>
                <br />
                <p className="text-sm text-[#4f5d77]">
                  <a href="#">
                    Adidas Air Jordan
                    <i className="icons material-icons md-launch"></i>
                  </a>
                  <br />
                  <a href="#">
                    Great product
                    <i className="icons material-icons md-launch"></i>
                  </a>
                </p>
                <br />
                <p className="text-sm text-[#4f5d77]">Payment: PayPal</p>
                <p className="text-xl font-bold">$457.14</p>
                <hr className="my-3" />
                <button
                  className="my-3 bg-white text-gray-800 border border-gray-300 px-4 py-2 rounded shadow hover:bg-gray-100"
                  href="#"
                >
                  Download recipe
                </button>
              </div>
            </aside>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default Transactions;
