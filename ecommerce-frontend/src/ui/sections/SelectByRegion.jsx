import RegionCard from "../components/cards/RegionCard";
import AE from "../../assets/Layout1/Image/flags/AE@2x.png";
import CN from "../../assets/Layout1/Image/flags/CN@2x.png";
import DE from "../../assets/Layout1/Image/flags/DE@2x.png";
import DK from "../../assets/Layout1/Image/flags/DK@2x.png";
import FR from "../../assets/Layout1/Image/flags/FR@2x.png";
import GB from "../../assets/Layout1/Image/flags/GB@2x.png";
import IT from "../../assets/Layout1/Image/flags/IT@2x.png";
import RU from "../../assets/Layout1/Image/flags/RU@2x.png";
import US from "../../assets/Layout1/Image/flags/US@2x.png";

const SelectedByRegion = () => {
  const regions = [
    {
      title: "United Arab Emirates",
      description: "Suppliers from UAE",
      flag: AE,
    },
    {
      title: "China",
      description: "Suppliers from China",
      flag: CN,
    },
    {
      title: "Germany",
      description: "Suppliers from Germany",
      flag: DE,
    },
    {
      title: "Denmark",
      description: "Suppliers from Denmark",
      flag: DK,
    },
    {
      title: "France",
      description: "Suppliers from France",
      flag: FR,
    },
    {
      title: "United Kingdom",
      description: "Suppliers from UK",
      flag: GB,
    },
    {
      title: "Italy",
      description: "Suppliers from Italy",
      flag: IT,
    },
    {
      title: "Russia",
      description: "Suppliers from Russia",
      flag: RU,
    },
    {
      title: "United States",
      description: "Suppliers from USA",
      flag: US,
    },
  ];

  return (
    <section className="max-w-[1180px]  mx-auto px-4 md:px-0">
      <h2 className="text-[20px] md:text-[24px] font-semibold mb-6">
        Suppliers by Region
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {regions.map((region, index) => (
          <RegionCard key={index} {...region} />
        ))}
      </div>
    </section>
  );
};

export default SelectedByRegion;
