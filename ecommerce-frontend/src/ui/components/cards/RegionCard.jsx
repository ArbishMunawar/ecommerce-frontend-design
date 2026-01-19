import React from "react";

const RegionCard = ({ flag, title, description }) => {
  return (
    <div className="flex items-start gap-3">
      <img src={flag} alt={title} className="w-8 h-6 object-cover" />
      <div>
        <h4 className="text-sm font-semibold text-gray-800">{title}</h4>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
    </div>
  );
};

export default RegionCard;
