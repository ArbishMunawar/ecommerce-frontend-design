import React from "react";
import Background from "../../assets/Image/backgrounds/Banner-board-800x420 2.png";
import Deals from "../sections/DealsAndOffers";
import CategorySection from "../sections/CategorySection";
import useFetch from "../../hooks/useFetch";
import SendQuoteSection from "../sections/SendQuoteSection";
import Recommendeditems from "../sections/Recommendeditems";
import ServicesSection from "../sections/ServiceSection";
import SelectedByRegion from "../sections/SelectByRegion";
import Newsletter from "../sections/Newsletter";
const HomePage = () => {
  const { data } = useFetch("http://localhost:3000/products");

  const homeOutdoor = data?.filter((p) => p.category === "Home & Outdoor");

  const electronics = data?.filter(
    (p) => p.category === "Consumer Electronics",
  );
  return (
    <div className="bg-graybg">
      <div className="lg:max-w-[1180px] mx-auto">
        <div className="w-full  mx-auto md:px-3 p-[20px]  ">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-white pt-[20px] pb-[30px] lg:rounded-lg border-[1px] border-gray-300">
            <div className="hidden md:block md:col-span-3 bg-white rounded-lg pl-[20px] ">
              <ul className=" text-[16px] text-darkGray font-[400] pl-[10px]">
                <li className="font-semibold hover:bg-iceBlue px-[10px] py-2 rounded-md cursor-pointer">
                  Automobiles
                </li>

                <li className="px-[10px] py-2 rounded-md hover:bg-iceBlue cursor-pointer transition">
                  Clothes and wear
                </li>

                <li className="px-[10px] py-2 rounded-md hover:bg-iceBlue cursor-pointer transition">
                  Home interiors
                </li>

                <li className="px-[10px] py-2 rounded-md hover:bg-iceBlue cursor-pointer transition">
                  Computer and tech
                </li>

                <li className="px-[10px] py-2 rounded-md hover:bg-iceBlue cursor-pointer transition">
                  Tools, equipments
                </li>

                <li className="px-[10px] py-2 rounded-md hover:bg-iceBlue cursor-pointer transition">
                  Sports and outdoor
                </li>

                <li className="px-[10px] py-2 rounded-md hover:bg-iceBlue cursor-pointer transition">
                  Animal and pets
                </li>

                <li className="px-[10px] py-2 rounded-md hover:bg-iceBlue cursor-pointer transition">
                  Machinery tools
                </li>

                <li className="px-[10px] py-2 rounded-md hover:bg-iceBlue cursor-pointer transition">
                  More category
                </li>
              </ul>
            </div>

            <div className="md:col-span-6">
              <div className="relative w-full h-[200px] sm:h-[260px] md:h-full overflow-hidden ">
                <img
                  src={Background}
                  alt="Electronic Items"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 flex flex-col  p-6">
                  <p className="font-normal text-[18px] md:text-[28px] md:text-base">
                    Latest trending
                  </p>
                  <h2 className="font-bold text-[18px] md:text-[32px] md:text-3xl">
                    Electronic items
                  </h2>

                  <button className="mt-4 w-fit bg-white px-4 py-2 rounded text-sm font-medium">
                    Learn more
                  </button>
                </div>
              </div>
            </div>

            <div className="hidden md:flex md:col-span-3 flex-col gap-4 md:mr-[20px]">
              <div className="bg-[#E3F0FF] rounded-lg p-4">
                <p className="font-medium">Hi, user</p>
                <button className="mt-2 w-full bg-azure-blue text-white py-2 rounded">
                  Join now
                </button>
                <button className="mt-2 w-full border  bg-white text-azure-blue py-2 rounded">
                  Log in
                </button>
              </div>

              <div className="bg-[#F38332] text-white p-4 rounded-lg ">
                Get US $10 off <br /> with a new supplier
              </div>

              <div className="bg-[#55BDC3] text-white p-4 rounded-lg">
                Send quotes with supplier preferences
              </div>
            </div>
          </div>
        </div>
      </div>
      <Deals />
      <CategorySection
        title="Home and  outdoor"
        bgImage="/images/homeandoutdoor.png"
        products={homeOutdoor?.slice(0, 8)}
      />

      <CategorySection
        title="Consumer electronics and gadgets"
        bgImage="/images/electronicbg.png"
        products={electronics?.slice(0, 8)}
      />
      <SendQuoteSection/>
      <Recommendeditems/>
      <ServicesSection/>
      <SelectedByRegion/>
      <Newsletter/>
    </div>
  );
};

export default HomePage;
