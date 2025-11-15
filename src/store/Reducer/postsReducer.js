import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  success: false,
  error: null,
  errorMsg: null,
  postData: null,
};

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    requestPostData: (state) => {
      state.loading = true;
      state.success = false;
      state.error = false;
    },
    successPostData: (state, action) => {
      state.loading = false;
      state.success = true;
      state.error = false;
      state.postData = action.payload;
    },
    failPostData: (state) => {
      state.loading = false;
      state.success = false;
      state.error = true;
    },
  },
});

export const { requestPostData, successPostData, failPostData } =
  postSlice.actions;

export default postSlice.reducer;
