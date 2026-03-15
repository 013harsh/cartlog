import axios from "../../api/axiosconfig";
import { loadproduct } from "../reducers/ProductSlice";

export const asyncloadProducts = () => async (dispatch, getState) => {
  try {
    const { data } = await axios.get("/products", []);
    dispatch(loadproduct(data));
  } catch (error) {
    console.log(error);
  }
};

export const asyncCreateProduct = (product) => async (dispatch, getState) => {
  try {
    await axios.post("/products", product);

    await dispatch(asyncloadProducts());
  } catch (error) {
    console.log(error);
  }
};

export const asyncupdateProduct =
  (id, product) => async (dispatch, getState) => {
    try {
      await axios.patch("/products/" + id, product);
      // dispatch(asyncupdateProduct());
      dispatch(asyncloadProducts());  // ✅ CORRECT - refreshes product list
    } catch (error) {
      console.log(error);
    }
  };
