import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { asynclogoutusers } from "../Store/actions/UserAction";
// import { useNavigate } from "react-router-dom";

const Nav = () => {
  // const navigator = useNavigate();
  // const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);
  console.log(users);

  // const logouthandler = () => {
  //   dispatch(asynclogoutusers());
  //   navigator("/");
  // };
  return (
    <nav className="flex items-center justify-center w-full h-16 gap-5 px-2 font-bold text-white bg-gray-800 border-white border-solid border-1">
      <NavLink to="/">Home</NavLink>
      {users ? (
        users.isAdmin || (
          <>
            <NavLink to="/admin/CreateProduct">CreateProduct</NavLink>
            <NavLink to="/admin/UserProfile">Settings</NavLink>

            {/* <button className="flex" onClick={logouthandler}>
              Logout
            </button> */}
          </>
        )
      ) : (
        <>
          <NavLink to="/Login">Login</NavLink>
        </>
      )}
    </nav>
  );
};

export default Nav;
