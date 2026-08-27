import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import CounsellingComponent from "../../components/counselling/CounsellingComponent";

function CounsellingDetails() {
  return (
    <div className="min-h-screen  ">
      <Header />
      <CounsellingComponent />
      <Footer />
    </div>
  );
}

export default CounsellingDetails;
