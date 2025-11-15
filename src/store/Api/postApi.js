import {
  requestPostData,
  successPostData,
  failPostData,
} from "../Reducer/postsReducer";

export const getPostData = () => {
  return async function (dispatch) {
    dispatch(requestPostData());
    console.log("ghh");

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");

      if (!res.ok) {
        throw new Error("Network Error");
      }

      const data = await res.json();
      dispatch(successPostData(data));
    } catch (error) {
      dispatch(failPostData(error.message));
    }
  };
};
