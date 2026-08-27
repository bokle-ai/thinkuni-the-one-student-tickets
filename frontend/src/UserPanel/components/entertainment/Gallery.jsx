import React from "react";
import { Armchair } from "lucide-react";
import Subheading from "../../shared/Subheading";
const Gallery = ({data}) => {
  
  return (
    <div>
      <div className=" my-12  bg-navy-900">
        <Subheading title="Gallery" icon={Armchair} hideLinks={true} />
        <div className="relative h-[430px] flex items-center justify-center  rounded-lg border overflow-hidden">
          <img src={data.layoutChart} alt="SeatingArrangement" className="" />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
