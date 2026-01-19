const Card = ({ product }) => {
  const { id, title, image, price, oldPrice } = product;

  const discount =
    oldPrice && oldPrice > price
      ? Math.round(((oldPrice - price) / oldPrice) * 100)
      : null;

  return (
    <div className="relative bg-white  mb-10">
      <div className="relative p-4">
        <img
          src={image}
          alt={title}
          className="h-[98px] w-[98px] object-contain"
        />
      </div>

      <div className="px-4 pb-4 text-center">
        <h2 className="text-sm font-medium truncate py-2">{title}</h2>
        {discount && (
          <span className="absolute top-[100%] left-1/2 -translate-x-1/2 bg-red-100 text-red-500 text-xs px-3 py-1 rounded-full">
            -{discount}%
          </span>
        )}
      </div>
    </div>
  );
};

export default Card;
