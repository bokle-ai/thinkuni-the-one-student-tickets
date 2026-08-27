import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faBoxOpen,
  faBoxArchive,
  faTicket,
  faUser,
  faLock,
  faUsersRectangle,
  faArrowRightFromBracket,
  faChevronDown,
  faChevronRight,
  faUsersGear,
  faMoneyBillTransfer,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSidebarStore } from "../store/useSidebarStore";

const menuItems = [
  { icon: faGauge, label: "Dashboard", link: "/dashboard" },
  {
    icon: faBoxOpen,
    label: "Products",
    subMenu: [
      { label: "Product List", link: "/vendor/products" },
      { label: "Add Entertainment", link: "/vendor/add-entertainment" },
      { label: "Add Food", link: "/vendor/add-food" },
      { label: "Add Fashion", link: "/vendor/add-fashion" },
      { label: "Add Education", link: "/vendor/add-education" },
      { label: "Add Counselling", link: "/vendor/add-counselling" },
      { label: "Add Careers", link: "/vendor/add-careers" },
      { label: "Add Stays PG", link: "/vendor/add-stays-pg" },
      { label: "Add Turf", link: "/vendor/add-turf" },
      { label: "Add Tours", link: "/vendor/add-tours" },
      { label: "Add Resort", link: "/vendor/add-resort" },
    ],
  },
  {
    icon: faBoxArchive,
    label: "Orders",
    subMenu: [
      { label: "My Orders", link: "/vendor/my-orders" },
      { label: "Order Details", link: "/vendor/order-details" },
    ],
  },
  {
    icon: faTicket,
    label: "Coupons",
    subMenu: [
      { label: "Add Coupon", link: "/vendor/add-coupon" },
      { label: "Coupons List", link: "/vendor/coupons-list" },
    ],
  },
  {
    icon: faMoneyBillTransfer,
    label: "Transactions",
    link: "/vendor/transactions",
  },
  { icon: faUser, label: "My Account", link: "/vendor/profile" },
  { icon: faUsersRectangle, label: "Vendor Support", link: "/vendor/support" },
  {
    icon: faUsersGear,
    label: "Advanced Controls",
    link: "/vendor/advanced-controls",
  },
  { icon: faArrowRightFromBracket, label: "Logout", link: "/logout" },
];

function SideBar() {
  const { isOpen } = useSidebarStore();
  const [openSubMenu, setOpenSubMenu] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1000) {
        useSidebarStore.setState({ isOpen: false });
      } else {
        useSidebarStore.setState({ isOpen: true });
      }
    };

    handleResize(); // Run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleToggleSubMenu = (label) => {
    setOpenSubMenu((prev) => (prev === label ? null : label));
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-sidebar text-white p-4 overflow-y-auto scrollbar-hide transition-all duration-300 ease-in-out ${
        isOpen ? "w-64" : "w-16"
      }`}
    >
      {/* Logo and Toggle Button */}
      <div className={`flex items-center mb-6 justify-center`}>
        {isOpen && (
          <img className="w-32 mt-2" src="/logo.png" alt="Think Uni Logo" />
        )}
      </div>

      {/* Navigation List */}
      <ul className="flex flex-col gap-2">
        {menuItems.map(({ icon, label, link, subMenu }, index) => (
          <li key={index} className="flex flex-col">
            {/* Parent Menu Item */}
            <Link
              to={link}
              className="flex items-center justify-between p-2 hover:bg-gray-700 rounded-lg cursor-pointer"
              onClick={() => subMenu && handleToggleSubMenu(label)}
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={icon} />
                <span
                  className={`${
                    isOpen ? "block" : "hidden"
                  } transition-all duration-200`}
                >
                  {label}
                </span>
              </div>
              {subMenu && isOpen && (
                <FontAwesomeIcon
                  icon={openSubMenu === label ? faChevronDown : faChevronRight}
                  className="text-sm"
                />
              )}
            </Link>

            {/* Submenu Items */}
            {subMenu && openSubMenu === label && (
              <ul className="ml-8 mt-1 space-y-1">
                {subMenu.map((subItem, subIndex) => (
                  <li key={subIndex}>
                    <Link
                      to={subItem.link}
                      className="flex items-center gap-2 p-2 text-sm text-gray-300 hover:text-white hover:bg-gray-600 rounded-lg cursor-pointer"
                    >
                      <span>{subItem.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default SideBar;
