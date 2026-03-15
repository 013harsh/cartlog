import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Products from "../pages/Products";
import Register from "../pages/Register";
import Login from "../pages/login";
import CreateProduct from "../pages/admin/CreateProduct";
import ProductDetails from "../pages/admin/ProductDetails";
import { useSelector } from "react-redux";
import UserProfile from "../pages/User/UserProfile";
// import AuthWrapper from "./AuthWrapper";
import PageNotFound from "../Component/PageNotFound";
const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Products />} />

      <Route path="/Login" element={<Login />} />
      <Route path="/Register" element={<Register />} />

      <Route path="/admin/CreateProduct" element={<CreateProduct />} />
      <Route path="/admin/UserProfile" element={<UserProfile />} />
      <Route path="/Product/:id" element={<ProductDetails />} />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default Mainroutes;
