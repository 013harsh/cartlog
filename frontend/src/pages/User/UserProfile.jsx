import React from "react";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncupdateusers } from "../../Store/actions/UserAction";
import { asyncdeleteusers } from "../../Store/actions/UserAction";
import { asynclogoutusers } from "../../Store/actions/UserAction";

const UserProfile = () => {
  const {
    userReducer: { users },
  } = useSelector((state) => state);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      username: users?.username,
      email: users?.email,
      password: users?.password,
    },
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const UpdateuserHandler = (user) => {
    dispatch(asyncupdateusers(users.id, user));
    navigate("/");
  };
  const LogoutHandler = () => {
    dispatch(asynclogoutusers());
    navigate("/Login");
  };
  const DeleteuserHandler = () => {
    dispatch(asyncdeleteusers(users.id));
    navigate("/Login");
  };

  return users ? (
    <div>
    <form
        onSubmit={handleSubmit(UpdateuserHandler)}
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
          className="p-4 mb-5 bg-transparent border-b-2 outline-0"
          type="email"
          placeholder="email"
        />

        <input
          {...register("password")}
          className="p-4 mb-5 bg-transparent border-b-2 outline-none"
          type="password"
          placeholder="password"
        />
        <button
          onClick={UpdateuserHandler}
          className="px-4 py-2 mb-5 text-white bg-blue-500 border-2 rounded-lg"
        >
          Update product
        </button>

        <button
          type="button"
          onClick={DeleteuserHandler}
          className="px-4 py-2 mb-5 text-white bg-red-500 border-2 rounded-lg"
        >
          Delete User
        </button>
        <button
          type="button"
          onClick={LogoutHandler}
          className="px-4 py-2 mb-5 text-white bg-orange-500 border-2 rounded-lg"
        >
          Logout
        </button>
      </form>
    </div>
  ) : (
    "loading"
  );
};

export default UserProfile;
