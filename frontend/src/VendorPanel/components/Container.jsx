import { useSidebarStore } from "../store/useSidebarStore";
import PropTypes from "prop-types";

function Container({ children }) {
  const { isOpen } = useSidebarStore();
  return (
    <div
      className={`${
        isOpen ? "ml-64" : "ml-16"
      } p-4 md:p-12 transition-all duration-300 ease-in-out`}
    >
      {children}
    </div>
  );
}
Container.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Container;
