import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { Star, Check } from "lucide-react";
import { useState } from "react";
import DiscountBanner from "../components/banners/DiscountBanner";

const ProductsDetailPage = () => {
  const { id } = useParams();
  const [tab, setTab] = useState("description");

  const { data, isLoading, error } = useFetch(
    `${import.meta.env.VITE_REACT_APP_API_URL}/products/${id}`,
  );
  const { data: allProducts } = useFetch(
    `${import.meta.env.VITE_REACT_APP_API_URL}/products`,
  );

  const relatedProducts = allProducts
    ?.filter((p) => p.subcategory === data.subcategory && p.id !== data.id)
    .slice(0, 4);

  const categoryProducts = allProducts
    ?.filter((p) => p.id !== data.id)
    .reduce((acc, product) => {
      const exists = acc.find((item) => item.category === product.category);

      if (!exists) {
        acc.push(product);
      }

      return acc;
    }, [])
    .slice(0, 6);

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6">Error loading product</p>;

  return (
    <div className="bg-graybg">
      <div className="max-w-[1180px] mx-auto p-4 space-y-6 ">
        <div className="bg-white border border-gray-200 rounded-lg p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="border border-gray-200 rounded flex items-center justify-center">
            <img
              src={data.image}
              alt={data.title}
              className="h-[300px] object-contain"
            />
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-green-600 text-[16px] flex items-center gap-1">
              <Check size={14} /> In stock
            </p>

            <h1 className="text-xl font-semibold">{data.title}</h1>

            <div className="flex items-center gap-2 text-[16px]">
              <div className="flex text-orange-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.round(data.rating) ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <span className="text-gray-500">
                {data.rating} • {data.reviewsCount || data.reviews} reviews •{" "}
                {data.sold || 0} sold
              </span>
            </div>

            <div className="flex gap-2 mt-3">
              {data.priceTiers?.map((tier, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded px-4 py-2 text-[16px] bg-gray-50"
                >
                  <p className="font-semibold text-red-600">${tier.price}</p>
                  <p className="text-gray-500 text-[13px]">
                    {tier.minQty}+ pcs
                  </p>
                </div>
              ))}
            </div>

            <div className="text-[16px] text-gray-600 mt-4 space-y-2">
              <div className="grid grid-cols-[120px_1fr] border-b border-gray-200 pb-2">
                <p>Price:</p>
                <p>Negotiable</p>
              </div>

              <div className="grid grid-cols-[120px_1fr]">
                <p>Category:</p>
                <p>{data.category}</p>
              </div>

              <div className="grid grid-cols-[120px_1fr]">
                <p>Color:</p>
                <p>{data.color}</p>
              </div>

              <div className="grid grid-cols-[120px_1fr]">
                <p>Brand:</p>
                <p>{data.brand || "Generic"}</p>
              </div>

              <div className="grid grid-cols-[120px_1fr]">
                <p>Stock:</p>
                <p>{data.stock}</p>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4 space-y-3 text-sm flex flex-col justify-between">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-5">
              <div className="bg-blue-100 text-blue-600 h-10 w-10 flex items-center justify-center rounded">
                R
              </div>
              <div className="text-[16px] font-medium ">
                <p className="font-medium">Supplier</p>
                <p className="text-gray-500">Trading Company</p>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-2">
              <p className="text-gray-600 text-[16px]">📍 Germany, Berlin</p>
              <p className="text-gray-600 text-[16px]">✔ Verified Seller</p>
              <p className="text-gray-600 text-[16px]">🚚 Worldwide shipping</p>
            </div>

            <div className="">
              <button className="w-full text-[16px] bg-azure-blue text-white py-2 rounded">
                Send inquiry
              </button>

              <button className="w-full text-[16px] border mt-2 border-gray-200 text-azure-blue py-2 rounded">
                Seller’s profile
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex gap-6 border-b border-gray-200 pb-2 text-gray-300 font-medium text-[16px]">
              {["description", "reviews", "shipping", "seller"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`capitalize ${
                    tab === t
                      ? "text-blue-600 border-b-2 border-gray-200 border-blue-600"
                      : "text-gray-500"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="mt-4 text-sm text-gray-600">
              {tab === "description" && (
                <p>{data.description || "No description available."}</p>
              )}

              {tab === "reviews" && <p>No reviews yet.</p>}
              {tab === "shipping" && <p>Worldwide shipping available.</p>}
              {tab === "seller" && <p>Verified international seller.</p>}
            </div>
            {data.features && data.features.length > 0 && (
              <div className="mt-6">
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  {data.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-4 bg-white">
            {relatedProducts?.map((product) => (
              <div
                key={product.id}
                className="flex gap-3  p-2 rounded hover:shadow cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-16 h-16 object-contain border border-gray-200"
                />

                <div>
                  <p className="text-sm font-medium line-clamp-2">
                    {product.title}
                  </p>

                  <p className="text-gray-500 font-semibold">
                    ${product.price}
                  </p>
                </div>
              </div>
            ))}

            {relatedProducts?.length === 0 && (
              <p className="text-gray-400 text-sm">No related products found</p>
            )}
          </div>
        </div>
        {categoryProducts?.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 mt-[30px]">
            <h2 className="text-lg font-semibold mb-4">
              Browse more categories
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {categoryProducts.map((product) => (
                <div
                  key={product.id}
                  className=" p-3 hover:shadow cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className=" border border-gray-200 rounded  h-32 w-full object-contain mb-2"
                  />

                  <p className="text-sm font-medium line-clamp-2">
                    {product.title}
                  </p>

                  <p className="text-xs text-gray-500">{product.category}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <DiscountBanner />
      </div>
    </div>
  );
};

export default ProductsDetailPage;
