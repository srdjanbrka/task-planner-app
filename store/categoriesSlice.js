import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    createCategory,
    getAllCategories,
} from "../firebase/firestore/categoriesCRUD";

export const startCategoriesListener = () => (dispatch) => {
  const unsubscribe = getAllCategories((data) => {
    dispatch(setCategories(data));
  });

  return unsubscribe;
};

export const addCategory = createAsyncThunk(
  "categories/addCategory",
  async (categoryData) => {
    await createCategory(categoryData);
  }
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState: {
    categories: [],
  },
  reducers: {
    setCategories: (state, action) => {
      state.categories = action.payload;
    },
  },
});

export const { setCategories } = categoriesSlice.actions;
export default categoriesSlice.reducer;