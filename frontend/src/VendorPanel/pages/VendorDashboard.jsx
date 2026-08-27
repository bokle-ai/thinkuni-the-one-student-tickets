import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faDownLong,
  faUpLong,
} from "@fortawesome/free-solid-svg-icons";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import TableComponent from "../components/Table";
function VendorDashboard() {
  const data = [
    { day: "Mon", revenue: 1200 },
    { day: "Tue", revenue: 2500 },
    { day: "Wed", revenue: 1800 },
    { day: "Thu", revenue: 3000 },
    { day: "Fri", revenue: 2700 },
    { day: "Sat", revenue: 3200 },
    { day: "Sun", revenue: 2900 },
  ];

  const tableData = [
    {
      productName: "Product A",
      dateTime: "2023-10-01 10:00",
      quantity: 10,
      price: 20,
      amount: 200,
    },
    {
      productName: "Product B",
      dateTime: "2023-10-01 11:00",
      quantity: 5,
      price: 30,
      amount: 150,
    },
    {
      productName: "Product C",
      dateTime: "2023-10-01 12:00",
      quantity: 8,
      price: 25,
      amount: 200,
    },
    {
      productName: "Product D",
      dateTime: "2023-10-01 13:00",
      quantity: 12,
      price: 15,
      amount: 180,
    },
    {
      productName: "Product E",
      dateTime: "2023-10-01 14:00",
      quantity: 7,
      price: 40,
      amount: 280,
    },
  ];

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-background w-full">
        <Header />
        <Container>
          <div className="flex flex-col md:flex-row gap:10 md:gap-24 items-center">
            <h3 className="text-3xl">Dashboard</h3>
            <input type="date" className="p-3 rounded-full shadow-lg" />
          </div>
          <div className="flex flex-col lg:flex-row gap-12 mt-10">
            <div className="w-full md:w-4/5 h-full md:h-96 grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto">
              <div className="p-5 rounded-md bg-white shadow-lg">
                <p className="text-xl">Customers</p>
                <p className="font-bold text-2xl my-3">10,098</p>
                <p className="text-green-500 font-semibold my-1">
                  <FontAwesomeIcon icon={faUpLong} /> 33%
                </p>
                <p className="text-xs text-gray-400 mb-3">Since Last Month</p>
              </div>
              <div className="p-5 rounded-md bg-white shadow-lg">
                <p className="text-xl">Orders</p>
                <p className="font-bold text-2xl my-3">1,983</p>
                <p className="text-red-500 font-semibold my-1">
                  <FontAwesomeIcon icon={faDownLong} /> 10%
                </p>
                <p className="text-xs text-gray-400 mb-3">Since Last Month</p>
              </div>
              <div className="p-5 rounded-md bg-white shadow-lg">
                <p className="text-xl">Earnings</p>
                <p className="font-bold text-2xl my-3">₹80,987</p>
                <p className="text-red-500 font-semibold my-1">
                  <FontAwesomeIcon icon={faDownLong} /> 22%
                </p>
                <p className="text-xs text-gray-400 mb-3">Since Last Month</p>
              </div>
              <div className="p-5 rounded-md bg-white shadow-lg">
                <p className="text-xl">Growth</p>
                <p className="font-bold text-2xl my-3">+55%</p>
                <p className="text-green-500 font-semibold my-1">
                  <FontAwesomeIcon icon={faUpLong} /> 23%
                </p>
                <p className="text-xs text-gray-400 mb-3">Since Last Month</p>
              </div>
            </div>

            <div className="w-full h-96 p-4 flex flex-col bg-white rounded-lg shadow-lg ">
              <h2 className="text-lg font-semibold my-5 text-center">
                Revenue Over the Last 7 Days
              </h2>
              <div className="flex-grow">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={data}
                    margin={{ top: 10, right: 20, left: -10, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                    <XAxis dataKey="day" tick={{ fill: "#555" }} />
                    <YAxis tick={{ fill: "#555" }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#ff9800"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                      activeDot={{ r: 8 }}
                      animationDuration={800}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="p-5 bg-white rounded-lg shadow-lg mt-12">
            <div className="flex justify-between items-center">
              <p className="text-2xl">Top Selling Products</p>
              <button className="bg-red-500 text-white p-2 rounded-md">
                Export
                <FontAwesomeIcon icon={faDownload} className="ml-2" />
              </button>
            </div>
            <TableComponent tableData={tableData} />
          </div>
        </Container>
      </div>
    </div>
  );
}

export default VendorDashboard;
