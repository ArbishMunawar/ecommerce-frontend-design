import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import Card from "../components/cards/DealsCard";
import Timer from "../components/common/Timer";

const Deals = () => {
  const { data, isLoading, error } = useFetch("http://localhost:3000/products");

  const discountedProducts =
    data?.filter((item) => item.oldPrice && item.oldPrice > item.price) || [];

  return (
    <section className="w-full max-w-[1180px] mx-auto mt-10 px-4">
      <div className="bg-white border border-gray-200 rounded-lg flex flex-col md:flex-row gap-6">
        
        <div className="flex justify-between md:block px-[16px] py-[14px] border-r border-gray-200">
          <div>
            <h2 className="text-[18px] md:text-[20px] font-bold">
              Deals and offers
            </h2>
            <p className="text-[13px] md:text-[16px] text-gray-500 mb-4">
              Hygiene equipments
            </p>
          </div>
          <Timer />
        </div>

        <div className="overflow-x-auto no-scrollbar flex-1">
          <div className="flex w-max">
            {isLoading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="text-red-500">Failed to load deals</p>
            ) : discountedProducts.length > 0 ? (
              discountedProducts.slice(0, 5).map((product, index) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className={`px-6 block ${
                    index !== 0 ? "border-l border-gray-200" : ""
                  } hover:bg-gray-50 transition`}
                >
                  <Card product={product} />
                </Link>
              ))
            ) : (
              <p>No deals available</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deals;
