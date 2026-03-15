import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Products = () => {
  const products = useSelector((state) => state.productReducer.products);

  const renderproduct = products.map((product) => {
    return (
      <div
        key={product.id}
        className="block p-3 w-[23%] h-[500px] m-[3%]  bg-zinc-800 rounded shadow-sm hover:shadow-blue-200"
      >
        <img
          className="w-[100%] h-[200px] p-1 mt-0 rounded-lg"
          src={product.image}
          alt="#"
        />

        <h1 className="mt-2 mb-3 text-2xl font-bold">{product.title}</h1>
        <h1 className="text-sm">{product.description?.slice(0, 100)}..</h1>
        <p className="mt-2 mb-3 text-xl font-bold text-green-500">
          ${product.price}
        </p>

        <div className="flex justify-between mt-3 item-center">
          <button className="px-2 bg-blue-500 rounded-sm">Add to Cart</button>
          
          <Link
            className="px-2 bg-blue-500 rounded-sm"
            to={`/Product/${product.id}`}
          >
            MORE INFO{" "}
          </Link>
        </div>
      </div>
    );
  });

  return products.length > 0 ? (
    <div className="flex flex-wrap w-full h-screen p-3 overflow-auto ">
      {renderproduct}
    </div>
  ) : (
    "Loading..."
  );
};

export default Products;
