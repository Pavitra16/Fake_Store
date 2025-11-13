const ProductCard = ({ item }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-200">
      <img
        src={item.image}
        alt={item.title}
        className="h-56 w-full object-contain p-4"
      />
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {item.title}
        </h3>
        <p className="text-gray-500 mt-1">${item.price}</p>
        <button className="mt-3 px-4 py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
