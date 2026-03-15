import axios from "../../api/axiosconfig";
import { loaduser } from "../reducers/UserSlice";

export const asynccurrentuser = () => async (dispatch, getState) => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) dispatch(loaduser(user));
    else console.log("no user found");
  } catch (error) {
    console.log(error);
  }
};

export const asynclogoutusers = () => async (dispatch, getState) => {
  try {
    localStorage.removeItem("user");
    console.log("logout successfully");
    dispatch(removeuser());
  } catch (error) {
    console.log(error);
  }
};

export const asyncloginusers = (user) => async (dispatch, getState) => {
  try {
    const { data } = await axios.get(
      `/users?email=${user.email}&password=${user.password}`
    );
    console.log("response from user api>>", data[0]);
    localStorage.setItem("user", JSON.stringify(data[0]));
    dispatch(loaduser(data[0]));
  } catch (error) {
    console.log(error);
  }
};

export const asyncregisterusers = (user) => async (dispatch, getState) => {
  try {
    const res = await axios.post("/users", user);
    console.log("response from user api>>", res);
    dispatch(loaduser(res.data));
  } catch (error) {
    console.log(error);
  }
};

export const asyncupdateusers = (id, user) => async (dispatch, getState) => {
  try {
    const { data } = await axios.patch("/users/" + id, user);
    console.log(data);
    localStorage.setItem("user", JSON.stringify(data));
    dispatch(asynccurrentuser());
  } catch (error) {
    console.log(error);
  }
};

export const asyncdeleteusers = (id) => async (dispatch, getState) => {
  try {
    await axios.delete("/users/" + id);
    // localStorage.setItem("user", JSON.stringify(data));
    dispatch(asynclogoutusers());
  } catch (error) {
    console.log(error);
  }
};

