import React from "react";

const ServiceCard = ({ image, icon, title, description }) => {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div className="overflow-hidden rounded">
        <img src={image} alt={title} className="w-full  object-cover" />
      </div>

      <div className="absolute left-[83%] -translate-x-1/2 top-23">
        <div className="w-[55px] h-[55px] rounded-full bg-[#D1E7FF]  flex items-center justify-center border border-white">
          {icon}
        </div>
      </div>

      <div className="bg-white pt-[16px] pb-[20px] pl-[20px] pr-[85px]  rounded shadow-md text-left ">
        <h3 className="text-[16px] font-semibold">{title}</h3>
      </div>
    </div>
  );
};

export default ServiceCard;
