import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
const AuthWrapper = () => {
  const { users } = useSelector((state) => state.userReducer);

  return users ? props.children : <Navigate to="/login" />;
};

export default AuthWrapper;
