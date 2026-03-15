import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { asyncupdateProduct } from "../../Store/actions/productAction";
// import { asyncdeleteProduct } from "../../Store/actions/productAction";
// import { useEffect } from "react";

const ProductDetails = () => {
  const { id } = useParams();
  const {
    productReducer: { products },
    userReducer: { users },
  } = useSelector((state) => state);
  const product = products?.find((product) => product.id === id);
  console.log(product, users);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      image: product?.image,
      title: product?.title,
      price: product?.price,
      category: product?.category,
      description: product?.description,
    },
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const UpdateProductHandler = (product) => {
    dispatch(asyncupdateProduct(id, product));
    navigate("/");
  };

  const DeleteHandler = () => {
    dispatch(asyncdeleteProduct(id, product));
    navigate("/Product");
  };

  return product ? (
    <>
      <div className="flex p-4 m-4 ">
        <img
          className="object-cover w-[20%] h-[20%] rounded-lg"
          src={product.image}
          alt=" #"
        />
        <div className="w-1/2 px-8 mx-8 ">
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <h1 className="font-bold text-green-400">${product.price}</h1>
          <p>{product.description}</p>
          <button className="p-1 mt-2 bg-blue-500 rounded-sm">
            Add to cart{" "}
          </button>
        </div>
      </div>
      <hr />

      {users ? (
        users.isAdmin || (
          <>
            <div>
              <form
                onSubmit={handleSubmit(UpdateProductHandler)}
                className="flex flex-col items-start justify-start w-[20%] m-20 "
              >
                <input
                  {...register("image")}
                  className="p-4 mb-5 bg-transparent border-b-2 outline-0"
                  type="url"
                  placeholder="image url"
                />
                <input
                  {...register("title")}
                  className="p-4 mb-5 bg-transparent border-b-2 outline-0"
                  type="text"
                  placeholder="title"
                />

                <input
                  {...register("price")}
                  className="p-4 mb-5 bg-transparent border-b-2 outline-none"
                  type="number"
                  placeholder="00.00"
                />

                <textarea
                  {...register("description")}
                  className="p-4 mb-5 overflow-auto bg-transparent border-b-2 outline-none"
                  type="text"
                  placeholder="enter description"
                ></textarea>

                <input
                  {...register("category")}
                  className="p-4 mb-5 bg-transparent border-b-2 outline-none"
                  type="text"
                  placeholder="select category"
                />

                <button className="px-4 py-2 mb-5 text-white bg-blue-500 border-2 rounded-lg">
                  Update product
                </button>

                <button
                  type="button"
                  onClick={DeleteHandler}
                  className="px-4 py-2 mb-5 text-white bg-blue-500 border-2 rounded-lg"
                >
                  Delete Product
                </button>
              </form>
            </div>
          </>
        )
      ) : (
        <>" "</>
      )}
    </>
  ) : (
    " "
  );
};

export default ProductDetails;

//   const { register, handleSubmit, reset } = useForm();

// useEffect(() => {
//   if (product) {
//     reset({
//       image: product.image,
//       title: product.title,
//       price: product.price,
//       category: product.category,
//       description: product.description,
//     });
//   }
// }, [product, reset]);
