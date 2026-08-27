import "../../styles/career.css";

import CareerOverview from "./CareerOverview";
import CompanyInfo from "./CompanyInfo";
import CareerImg from "./CareerImg";
import CareerHeader from "./CareerHeader";
import CareerInfo from "./CareerInfo";
import CareerDescription from "./CareerDescription";
import CareerResponsibilities from "./CareerResponsibilities";
import CareerQualifications from "./CareerQualifications";
import CareerSkills from "./CareerSkills";
import CareerTags from "./CareerTags";
import CareerRelated from "./CareerRelated";

function CareerComponent() {
  return (
    <div className="career-container w-[90%] mx-auto my-4 lg:my-8 xl:my-12 xl:w-4/5">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="career-main bg-white rounded border border-[#eff0f2] w-full lg:w-[70%]">
          <CareerImg />
          <div className="career-content mt-12 p-4 md:p-10">
            <CareerHeader />
            <CareerInfo />
            <CareerDescription />
            <CareerResponsibilities />
            <CareerQualifications />
            <CareerSkills />
            <CareerTags />
          </div>
        </div>
        <div className="career-sidebar w-full lg:w-[30%]">
          <CareerOverview />
          <CompanyInfo />
        </div>
      </div>
      <CareerRelated />
    </div>
  );
}

export default CareerComponent;
