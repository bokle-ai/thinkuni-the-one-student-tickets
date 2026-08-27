import EducationSlider from "./EducationSlider";
import EducationDescription from "./EducationDescription";
import EducationDetailCard from "./EducationDetailCard";
import EducationGuidelines from "./EducationGuidelines";
import EducationContent from "./EducationContent";
import EducationTerms from "./EducationTerms";
import EducationFaqs from "./EducationFaqs";
import EducationSimilar from "./EducationSimilar";
import EducationPrice from "./EducationPrice";

function EducationComponent() {
  return (
    <section className="max-w-[90%] sm:max-w-[80%] px-4 mx-auto py-12">
      <div className="flex flex-col xl:flex-row xl:items-top xl:justify-between gap-8">
        <div className="education-main w-full xl:w-3/4">
          <EducationSlider />
          <EducationDescription />
          <EducationGuidelines />
          <EducationContent />
          <EducationTerms />
          <EducationFaqs />
        </div>
        <div className="education-sider w-full xl:w-1/4">
          <EducationDetailCard />
          <EducationPrice />
        </div>
      </div>
      <EducationSimilar />
    </section>
  );
}

export default EducationComponent;
