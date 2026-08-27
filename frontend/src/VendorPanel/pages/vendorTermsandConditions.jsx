import Footer from "../../UserPanel/shared/Footer";
import Header from "../../UserPanel/shared/Header";
import EducationTermsAndConditions from "../components/educationTerms";
import FashionTermsAndConditions from "../components/fashionTerms";
import FoodTermsAndConditions from "../components/foodTerms";
import StaysTermsAndConditions from "../components/staysTerms";
import EntertainmentTermsAndConditions from "../components/entertainmentTerms";

function VendorTermsAndConditions() {
  return (
    <>
    <Header />
    <div className="p-8 bg-white text-gray-800 flex justify-center">
      <div className="w-full">
        <h2 className="text-3xl font-bold text-center mb-4">Vendor Terms and Conditions</h2>
        <p className="text-center text-gray-600 mb-6">Last Updated: April 13, 2025</p>
        <FashionTermsAndConditions />
        <FoodTermsAndConditions />
        <EducationTermsAndConditions />
        <EntertainmentTermsAndConditions />
        <StaysTermsAndConditions />
      </div>
    </div>
    <Footer />
    </>
  );
}

export default VendorTermsAndConditions;
