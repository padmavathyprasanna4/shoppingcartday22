// reducers/ShoppingReducer.jsx

const initialState = {
  products: [
    { id: 1, name: "Apple", price: 2.0 },
    { id: 2, name: "Bread", price: 3.5 },
    { id: 3, name: "Milk", price: 4.2 },
    { id: 4, name: "Eggs", price: 6.0 },
  ],
  cart: [
    // { id, name, price, qty }
  ],
};

export const ShoppingReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const existing = state.cart.find((i) => i.id === product.id);

      if (existing) {
        return {
          ...state,
          cart: state.cart.map((i) =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...product, qty: 1 }],
      };
    }

    case "REMOVE_FROM_CART": {
      const id = action.payload;
      return {
        ...state,
        cart: state.cart.filter((i) => i.id !== id),
      };
    }

    case "UPDATE_QTY": {
      const { id, qty } = action.payload;

      // If qty <= 0, remove item
      if (qty <= 0) {
        return {
          ...state,
          cart: state.cart.filter((i) => i.id !== id),
        };
      }

      return {
        ...state,
        cart: state.cart.map((i) => (i.id === id ? { ...i, qty } : i)),
      };
    }

    case "CLEAR_CART": {
      return { ...state, cart: [] };
    }

    default:
      return state;
  }
};
