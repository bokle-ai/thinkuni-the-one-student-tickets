import CounsellingSlider from "./CounsellingSlider";
import CounsellingDescription from "./CounsellingDescription";
import CounsellingDetailCard from "./CounsellingDetailCard";
import CounsellingGuidelines from "./CounsellingGuidelines";
import CounsellingContent from "./CounsellingContent";
import CounsellingTerms from "./CounsellingTerms";
import CounsellingFaqs from "./CounsellingFaqs";
import CounsellingSimilar from "./CounsellingSimilar";
import CounsellingPrice from "./CounsellingPrice";

function CounsellingComponent() {
  return (
    <section className="max-w-[90%] sm:max-w-[80%] px-4 mx-auto py-12">
      <div className="flex flex-col xl:flex-row xl:items-top xl:justify-between gap-8">
        <div className="counselling-main w-full xl:w-3/4">
          <CounsellingSlider />
          <CounsellingDescription />
          <CounsellingGuidelines />
          <CounsellingContent />
          <CounsellingTerms />
          <CounsellingFaqs />
        </div>
        <div className="counselling-sider w-full xl:w-1/4">
          <CounsellingDetailCard />
          <CounsellingPrice />
        </div>
      </div>
      <CounsellingSimilar />
    </section>
  );
}

export default CounsellingComponent;
