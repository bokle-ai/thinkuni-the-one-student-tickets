import StaySlider from "./StaySlider";
import StayLocation from "./StayLocation";
import StayDetailCard from "./StayDetailCard";
import StayContent from "./StayContent";
import StayTerms from "./StayTerms";
import StayFaqs from "./StayFaqs";
import StaySimilar from "./StaySimilar";
import StayReserve from "./StayReserve";

function StayComponent() {
  return (
    <section className="max-w-[90%] sm:max-w-[80%] px-4 mx-auto py-12">
      <div className="flex flex-col xl:flex-row xl:items-top xl:justify-between gap-8">
        <div className="stay-main w-full xl:w-3/4">
          <StaySlider />
          <StayLocation />
          <StayContent />
          <StayTerms />
          <StayFaqs />
        </div>
        <div className="stay-sider w-full xl:w-1/4">
          <StayDetailCard />
          <StayReserve />
        </div>
      </div>
      <StaySimilar />
    </section>
  );
}

export default StayComponent;
