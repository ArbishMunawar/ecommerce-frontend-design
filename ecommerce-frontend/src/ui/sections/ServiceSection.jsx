import React from "react";
import service from '../../assets/Image/backgrounds/service.png'
import service1 from '../../assets/Image/backgrounds/service1.png'
import service2 from '../../assets/Image/backgrounds/service2.png'
import service3 from '../../assets/Image/backgrounds/service4.png'
import ServiceCard from "../components/cards/ServiceCard";
import {
  Truck,
  ShieldCheck,
  Headphones,
  RefreshCcw,
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      title: "Source from Industry Hubs",
      image: service,
      icon: <Truck size={32} className="text-blue-600" />,
    },
    {
      title: "Customize Your Products",
      image: service1,
      icon: <ShieldCheck size={32} className="text-blue-600" />,
    },
    {
      title: "Fast, reliable shipping by ocean or air",
      image: service2,
      icon: <Headphones size={32} className="text-blue-600" />,
    },
    {
      title: "Product monitoring and inspection",
      image: service3,
      icon: <RefreshCcw size={32} className="text-blue-600" />,
    },
  ];

  return (
    <section className="max-w-[1180px] mx-auto px-4 md:px-0 pb-[30px]">
         <h2 className="text-[20px] md:text-[24px] font-semibold mb-6">
       Our Extra Service
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
