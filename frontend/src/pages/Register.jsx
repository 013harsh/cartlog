import { nanoid } from "@reduxjs/toolkit";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncregisterusers} from "../Store/actions/UserAction";

 
const Register = () => {
  const { register, handleSubmit}= useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const RegisterHandler = (user) => {
    user.id = nanoid();
    user.isAdmin = false;
    dispatch(asyncregisterusers(user));
    navigate("/Login");
  };

  return (
    <form
      onSubmit={handleSubmit(RegisterHandler)}
      className="flex flex-col items-start justify-start w-1/4 m-20 "
    >
      <input
        {...register("username")}
        className="p-4 mb-5 bg-transparent border-b-2 outline-0"
        type="text"
        placeholder="username"
      />

      <input
        {...register("email")}
        className="p-4 mb-5 bg-transparent border-b-2 outline-none"
        type="email"
        placeholder="email"
      />

      <input
        {...register("password")}
        className="p-4 mb-5 bg-transparent border-b-2 outline-none"
        type="password"
        placeholder="*********"
      />
      <button>Register</button>

      <p className="mt-5 text-sm">
        Already have an account?{" "}
        <Link className="text-blue-500" to="/login">
          Login User
        </Link>
      </p>
    </form>
  );
};

export default Register;
