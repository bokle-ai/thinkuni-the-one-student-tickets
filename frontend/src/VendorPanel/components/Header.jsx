import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faBell,
  faGear,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import { useSidebarStore } from "../store/useSidebarStore";

function Header() {
  const { isOpen, toggleSidebar } = useSidebarStore();

  return (
    <header
      className={
        "flex items-center justify-between transition-all duration-300 ease-in-out " +
        (isOpen ? "ml-64" : " ml-16")
      }
    >
      <button
        onClick={() => toggleSidebar()}
        className="text-[#D5D7DB] text-lg focus:outline-none p-5"
        aria-label="Toggle Sidebar"
      >
        <FontAwesomeIcon icon={faBars} />
      </button>
      <div className="flex items-center justify-between p-4 w-80">
        <FontAwesomeIcon icon={faSearch} color="#D5D7DB" className="w-6 h-6" />
        <FontAwesomeIcon icon={faBell} color="#D5D7DB" className="w-6 h-6" />
        <FontAwesomeIcon icon={faGear} color="#D5D7DB" className="w-6 h-6" />
        <img
          src="https://placehold.co/40x40"
          alt="Placeholder"
          className="rounded-full border-4 border-white"
        />
      </div>
    </header>
  );
}

export default Header;
