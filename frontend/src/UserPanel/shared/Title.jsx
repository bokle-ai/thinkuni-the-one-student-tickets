import React from "react";

const Title = ({ children, fontSize = "text-md", text }) => {
  return (
    <div className={`${fontSize}  text-[#242E44] font-[anton] uppercase m-2`}>
      {text || children}
    </div>
  );
};

export default Title;
