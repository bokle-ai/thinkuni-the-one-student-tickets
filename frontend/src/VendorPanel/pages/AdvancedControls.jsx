import { Link } from "react-router-dom";
import cook from "../../assets/cook.jpg";
import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";

function AdvancedControls() {
  return (
    <div className="flex">
      <SideBar />
      <div className="bg-gray-100 w-full min-h-screen">
        <Header />
        <Container>
          <div className="min-h-screen flex flex-col">
            <div className="flex-1 flex items-center justify-center bg-white px-4 sm:px-6 lg:px-8">
              <div className="text-center py-10 max-w-lg w-full">
                <img
                  src={cook}
                  className="w-full h-auto max-w-xs mx-auto object-contain"
                  alt="Cooking"
                />
                <h2 className="text-2xl sm:text-3xl font-[anton] font-thin text-gray-800 mt-4">
                  Content serving soon!
                </h2>
                <Link
                  to="/dashboard"
                  className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 text-white text-base sm:text-lg font-semibold hover:bg-orange-600 transition"
                >
                  Go Back Home
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default AdvancedControls;
