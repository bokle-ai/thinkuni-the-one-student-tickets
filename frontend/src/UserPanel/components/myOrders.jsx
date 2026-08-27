import { Link } from "react-router-dom";


function MyOrders() {
  const tableData = [
    { index: 1, id: "ORD-001", price: "$100", status: "Delivered", date: "2023-10-01" , items : "2" },
    { index: 2, id: "ORD-002", price: "$200", status: "Failed", date: "2023-10-02" , items : "3" },
    { index: 3, id: "ORD-003", price: "$150", status: "Completed", date: "2023-10-03" , items : "1" },
  ];

  return (
    <>
      <div className="bg-white p-5 rounded-lg shadow-lg mt-5 w-full">
        <div className="flex flex-wrap gap-4 justify-between items-center border-b pb-4">
          <input
            type="text"
            className="form-control w-full sm:w-1/2 p-2 border rounded"
            placeholder="Search"
          />
          <select name="status" id="status-filter" className="form-control w-full sm:w-1/4 p-2 border rounded">
            <option value="all">Show All</option>
            <option value="active">Active</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>
        {/* Table for large screens */}
        <div className="hidden lg:block mt-5">
          <table className="w-full border-collapse">
            <thead className="bg-[#f7f8f9] font-semibold text-[#495058] text-sm">
              <tr>
                <th className="p-4 text-start">SI No.</th>
                <th className="p-4 text-start">Order ID</th>
                <th className="p-4 text-start">Price</th>
                <th className="p-4 text-start">Status</th>
                <th className="p-4 text-start">Date</th>
                <th className="p-4 text-start">Action</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((data) => (
                <tr key={data.id} className="border-b">
                  <td className="p-4 text-start text-[#4f5d77] text-sm">{data.index}</td>
                  <td className="p-4 text-start text-[#4f5d77] text-sm">{data.id}</td>
                  <td className="p-4 text-start text-[#4f5d77] text-sm">{data.price}</td>
                  <td className="p-4 text-start text-[#4f5d77] text-sm">{data.status}</td>
                  <td className="p-4 text-start text-[#4f5d77] text-sm">{data.date}</td>
                  <td className="p-4 text-start text-[#4f5d77] text-sm">
                    <Link to={`/order-details/${data.id}`}>
                    <button className="primary-button text-white px-3 py-1 rounded text-xs !bg-[#FE7A00]">
                      Details
                    </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Cards for smaller screens */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4">
          {tableData.map((data) => (
            <div key={data.id} className="bg-[#f7f8f9] p-4 rounded-lg shadow-md flex justify-between items-start">
            {/* Left Section */}
            <div>
              <p className="text-sm text-[#4f5d77]"><strong>ID:</strong> {data.id}</p>
              <p className="text-sm text-[#4f5d77]"><strong>Price:</strong> {data.price}</p>
              <p className="text-sm text-[#4f5d77]"><strong>Items:</strong> {data.items}</p>
            </div>
          
            {/* Right Section */}
            <div className="text-right">
              <p className={`text-sm font-semibold ${data.status === 'Completed' ? 'text-green-600' : 'text-red-600'}`}>
                {data.status}
              </p>
              <Link to={`/order-details/${data.id}`}>
                <p className="text-sm text-[#FE7A00] mt-6 cursor-pointer">View Details</p>
              </Link>
            </div>
          </div>



          
          ))}
        </div>
      </div>
    </>
  );
}

export default MyOrders;
