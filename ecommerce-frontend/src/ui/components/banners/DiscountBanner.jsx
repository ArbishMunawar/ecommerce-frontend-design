const DiscountBanner = () => {
  return (
    <div className="max-w-[1180px] mx-auto px-4 md:px-0">
      <div className="relative overflow-hidden rounded-lg bg-[#237CFF] text-white px-6  py-5">
        <div className="absolute right-0 top-0 h-full w-[50%] bg-blue-700 skew-x-[20deg] translate-x-16 z-0" />

        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h2 className="text-[24px] font-semibold">
              Super discount on more than 100 USD
            </h2>
            <p className="text-[16px] text-blue-100 mt-1">
              Have you ever finally just write dummy info
            </p>
          </div>

          <button className="bg-[#FF9017] transition text-white text-sm font-medium px-4 py-2 rounded">
            Shop now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiscountBanner;
