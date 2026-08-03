// store.js
import { configureStore } from "@reduxjs/toolkit";
import venueReducer from "./features/ProductSelection/SelectVenue/venueSlice";
import avReducer from "./features/ProductSelection/SelectAddon/avSlice";
import mealsReducer from "./features/ProductSelection/SelectMeal/mealsSlice";

export default configureStore({
  reducer: {
    venue: venueReducer,
    av: avReducer,
    meals: mealsReducer,
  },
});
