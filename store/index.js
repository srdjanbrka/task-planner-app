import { configureStore } from "@reduxjs/toolkit";
import contactsReducer from "./contactsSlice";
import categoriesReducer from "./categoriesSlice";

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    categories: categoriesReducer,
  },
});