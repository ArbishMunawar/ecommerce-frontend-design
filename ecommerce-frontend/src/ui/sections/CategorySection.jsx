import { Link } from "react-router-dom";

const CategorySection = ({ title, bgImage, products }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg grid grid-cols-1 md:grid-cols-5 overflow-hidden w-full max-w-[1180px] mx-auto mt-10">
      
      <div
        className="hidden md:flex p-6 flex-col bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <h2 className="text-lg font-semibold pb-6">{title}</h2>

        <Link
          to={`/category/${title.toLowerCase().replace(/\s/g, "-")}`}
          className="bg-white w-fit px-4 py-2 rounded text-sm font-medium"
        >
          Source now
        </Link>
      </div>

      <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-4">
        {products?.map((item) => (
          <Link
            key={item.id}
            to={`/products/${item.id}`}
            className="p-4 text-sm border-t border-gray-200 md:border-l first:border-t-0 md:first:border-l-0 md:[&:nth-child(-n+4)]:border-t-0 hover:bg-gray-50 transition"
          >
            <p className="mb-1 font-medium">{item.title}</p>

            <p className="text-gray-500 text-xs mb-2">
              From USD {item.price}
            </p>

            <img
              src={item.image}
              alt={item.title}
              className="h-[96px] w-[96px] object-contain ml-auto"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
