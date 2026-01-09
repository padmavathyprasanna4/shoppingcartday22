// store/store.jsx
import { createStore } from "redux";
import { ShoppingReducer } from "../reducers/ShoppingReducer";

export const store = createStore(
  ShoppingReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
