import { Home, Users, Settings, Building2 , Tickets, FileText, ChartColumnIncreasing, BedDouble} from "lucide-react";
import { Link } from "react-router-dom";
import { PiOfficeChair } from "react-icons/pi";


const Sidebar = () => (
    <aside className="w-64 bg-white shadow-md h-full p-4">
      <div className="text-xl font-bold mb-8">Super Admin</div>
      <nav className="flex flex-col gap-4">
        <Link to="/admin" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <Home size={18} /> Dashboard
        </Link>
        <Link to="/admin/users" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <Users size={18} /> Users
        </Link>
        <Link to="/admin/vendors" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <Building2 size={18} /> Vendors
        </Link>
        <Link to="/admin/usersupport" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <FileText size={18} /> User Support
        </Link>
        <Link to="/admin/vendor-leads" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <ChartColumnIncreasing size={18} /> Vendor Leads
        </Link>
        <Link to="/admin/event-products" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <Tickets size={18} /> Event Products
        </Link>
        <Link to="/admin/career-products" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <PiOfficeChair size={18} /> Career Products
        </Link>
        <Link to="/admin/stay-products" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <BedDouble size={18} /> Stays Products
        </Link>
        <Link to="/admin/settings" className="flex items-center gap-2 text-gray-700 hover:text-black">
          <Settings size={18} /> Settings
        </Link>
      </nav>
    </aside>
);

export default Sidebar;