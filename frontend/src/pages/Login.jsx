import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncloginusers } from "../Store/actions/UserAction";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const navigator = useNavigate();
  const dispatch = useDispatch();

  const LoginHandler = (user) => {
    console.log(user);
    dispatch(asyncloginusers(user));
    navigator("/")
    // reset();
  };

  return (
    <form
      onSubmit={handleSubmit(LoginHandler)}
      className="flex flex-col items-start justify-start w-1/4 m-20 "
    >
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
        autoComplete="password"
      />
      <button>Login</button>

      <p className="mt-5 text-sm">
        don't have an account?{"  "}
        <Link className="text-blue-500" to="/register">
          Register User
        </Link>
      </p>
    </form>
  );
};

export default Login;
