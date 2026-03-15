import { nanoid } from "@reduxjs/toolkit";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncCreateProduct } from "../../Store/actions/productAction";

const CreateProduct = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const CreateProductHandler = (product) => {
    product.id = nanoid();
    console.log(product);
    dispatch(asyncCreateProduct(product));
    reset();
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit(CreateProductHandler)}
      className="flex flex-col items-start justify-start w-1/4 m-20 "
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
        className="p-4 mb-5 bg-transparent border-b-2 outline-none "
        type="text"
        placeholder="enter description"
      ></textarea>

      <input
        {...register("category")}
        className="p-4 mb-5 bg-transparent border-b-2 outline-none"
        type="text"
        placeholder="select category"
      />

      <button className="p-4 mb-5 text-white bg-blue-500 border-2 rounded-lg">
        create product
      </button>
    </form>
  );
};

export default CreateProduct;
