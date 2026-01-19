import React from "react";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";

const Recommendeditems = () => {
  const { data, isLoading, error } = useFetch("http://localhost:3000/products");

  const recommendedProducts =
    data?.filter((item) => item.isRecommended === true) || [];

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6">Error loading products</p>;

  return (
    <section className="max-w-[1180px] mx-auto py-[30px]">
      <h2 className="text-[20px] md:text-[24px] font-semibold mb-6">
        Recommended items
      </h2>

      <div className="grid grid-cols-2 px-4 md:p-0 md:grid-cols-5 gap-[20px]">
        {recommendedProducts.map((item) => (
          <Link
            key={item.id}
            to={`/products/${item.id}`}
            className="border border-gray-300 bg-white rounded p-4 hover:shadow-md transition block"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-36 w-full object-contain mb-3"
            />

            <p className="font-semibold">${item.price}</p>
            <h3 className="text-sm text-gray-500">{item.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Recommendeditems;
