import { Search, Menu } from "lucide-react";
import Profileicon from '../../../assets/icons/profileicon'
import Messageicon from '../../../assets/icons/messageicon'
import Ordericon from '../../../assets/icons/ordericon'
import Carticon from '../../../assets/icons/carticon'
import Logo from '../../../assets/Layout/Brand/Logo.png'
export default function Navbar() {
  return (
    <header className="w-full  bg-white">
      <div className="lg:max-w-[1180px] mx-auto  flex items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
         
         <img src={Logo} alt="" srcset="" />
        </div>

        <div className="flex flex-1 max-w-2xl border-2 border-azure-blue  rounded overflow-hidden">
          <input
            type="text"
            placeholder="Search"
            className="flex-1 px-3 py-2  outline-none"
          />
          <select className="border-l-2 px-3  border-azure-blue outline-none text-sm">
            <option>All category</option>
            <option>Electronics</option>
            <option>Fashion</option>
          </select>
          <button className="bg-azure-blue px-4 text-white flex items-center gap-1">
            <Search size={16} />
            Search
          </button>
        </div>

        <div className="flex items-center gap-6 text-gray-600 text-sm">
          <IconItem icon={<Profileicon size={18} />} label="Profile" />
          <IconItem icon={<Messageicon size={18} />} label="Message" />
          <IconItem icon={<Ordericon size={18} />} label="Orders" />
          <IconItem icon={<Carticon size={18} />} label="My cart" />
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="max-w-[1180px] mx-auto flex items-center justify-between px-4 py-[17px] text-sm">
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 font-medium">
              <Menu size={18} />
              All category
            </button>
            <a href="#" className="hover:text-blue-600">Hot offers</a>
            <a href="#" className="hover:text-blue-600">Gift boxes</a>
            <a href="#" className="hover:text-blue-600">Projects</a>
            <a href="#" className="hover:text-blue-600">Menu item</a>
            <a href="#" className="hover:text-blue-600 flex items-center gap-1">
              Help ▾
            </a>
          </div>

          <div className="flex items-center gap-6 text-gray-600">
            <span className="cursor-pointer">English, USD ▾</span>
            <span className="cursor-pointer flex items-center gap-1">
              Ship to 🇩🇪 ▾
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function IconItem({ icon, label }) {
  return (
    <div className="flex flex-col items-center cursor-pointer hover:text-blue-600">
      {icon}
      <span className="text-xs">{label}</span>
    </div>
  );
}
