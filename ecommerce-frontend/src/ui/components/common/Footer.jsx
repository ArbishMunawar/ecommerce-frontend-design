import React from "react";
import Logo from "../../../assets/Layout/Brand/Logo.png";
import Group from "../../../assets/Layout/Misc/Group.png";
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

import Market from "../../../assets/Layout/Misc/market-button.png";
const Footer = () => {
  return (
    <footer className=" text-gray-700 bg-white">
      <div className="max-w-[1180px]  mx-auto px-6 md:px-0 py-10 flex flex-col md:flex-row md:justify-between gap-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2   text-blue-500 font-bold text-[16px] ">
            <img src={Logo} alt="" srcset="" />
          </div>
          <p>
            Best information about the company goes <br /> here but now lorem
            ipsum is
          </p>
          <div className="flex gap-4">
            <a className="h-[30px] w-[30px] flex items-center justify-center rounded-full bg-gray-400 text-white hover:bg-blue-600 transition">
              <Facebook size={16} />
            </a>

            <a className="h-[30px] w-[30px] flex items-center justify-center rounded-full bg-gray-400 text-white hover:bg-blue-600 transition">
              <Twitter size={16} />
            </a>

            <a className="h-[30px] w-[30px] flex items-center justify-center rounded-full bg-gray-400 text-white hover:bg-blue-600 transition">
              <Linkedin size={16} />
            </a>

            <a className="h-[30px] w-[30px] flex items-center justify-center rounded-full bg-gray-400 text-white hover:bg-blue-600 transition">
              <Instagram size={16} />
            </a>

            <a className="h-[30px] w-[30px] flex items-center justify-center rounded-full bg-gray-400 text-white hover:bg-blue-600 transition">
              <Youtube size={16} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <h3 className="font-semibold mb-2">About</h3>
            <ul className="text-[16px] text-gray-500 space-y-1">
              <li>About Us</li>
              <li>Find store</li>
              <li>Categories</li>
              <li>Blogs</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Partnership</h3>
            <ul className="text-[16px] text-gray-500 space-y-1">
              <li>About Us</li>
              <li>Find store</li>
              <li>Categories</li>
              <li>Blogs</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Information</h3>
            <ul className="text-[16px] text-gray-500 space-y-1">
              <li>Help Center</li>
              <li>Money Refund</li>
              <li>Shipping</li>
              <li>Contact us</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">For users</h3>
            <ul className="text-[16px] text-gray-500  space-y-1">
              <li>Login</li>
              <li>Register</li>
              <li>Settings</li>
              <li>My Orders</li>
            </ul>
          </div>
        </div>

        {/* App Store Buttons */}
        <div className="flex flex-col gap-2 mt-4 md:mt-0">
          <h2 className="text-[16px] font-semibold">Get App</h2>
          <img src={Group} alt="" srcset="" />
          <img src={Market} alt="" srcset="" />
        </div>
      </div>

      <div className=" bg-[#DEE2E7] text-center text-gray-800 py-4 border-t border-gray-200">
        © 2023 Ecommerce.

      </div>
    </footer>
  );
};

export default Footer;
