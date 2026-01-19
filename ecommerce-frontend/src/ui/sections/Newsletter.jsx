import React from "react";
import EmailIcon  from '../../assets/icons/emailicon'
const Newsletter = () => {
  return (
    <div className="bg-gray-200 mt-[46px] text-center py-[38px]">
      <h2 className="text-[18px] md:text-[20px] font-semibold mb-2">
        Subscribe on our newsletter
      </h2>
      <p className="text-[14px] md:text-[16px] text-gray-800 mb-4">
        Get daily news on upcoming offers from many suppliers all over the world
      </p>
      <div className="flex justify-center items-center gap-2 max-w-sm mx-auto ">
        <div className="bg-white rounded-md  pl-2 flex items-center">
          <EmailIcon className="w-5 h-5  text-gray-600" />
        <input
          type="email"
          placeholder="Email"
          className="w-full px-2 py-2 "
        />
        </div>
        <button className="px-4 py-2 bg-azure-blue text-white rounded-md hover:bg-azure-blue">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default Newsletter;
