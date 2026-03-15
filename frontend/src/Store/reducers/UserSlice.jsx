import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: null,
};

const UserSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    loaduser: (state, action) => {
      state.users = action.payload;
    },
    removeuser: (state, action) => {
      state.users = null;
    },
  },
});

export const { loaduser, removeuser} = UserSlice.actions;
export default UserSlice.reducer;
