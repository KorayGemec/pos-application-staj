import { createSlice } from "@reduxjs/toolkit";

// LocalStorage'daki veriyi güvenli ve doğru formatta okuma
const getInitialCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart && Array.isArray(savedCart.cartItems)) {
      return savedCart;
    }
  } catch (error) {
    console.log(error);
  }
  return {
    cartItems: [],
    total: 0,
    tax: 8,
  };
};

const cartSlice = createSlice({
  name: "cart",
  initialState: getInitialCart(),
  reducers: {
    addProduct: (state, action) => {
      const findItem = state.cartItems.find(
        (item) => item._id === action.payload._id
      );

      const price = Number(action.payload.price) || 0;

      if (findItem) {
        findItem.quantity += 1;
      } else {
        state.cartItems.push({
          ...action.payload,
          price: price,
          quantity: 1,
        });
      }

      state.total += price;
    },
    deleteCart: (state, action) => {
      const price = Number(action.payload.price) || 0;
      const quantity = Number(action.payload.quantity) || 1;

      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload._id
      );
      state.total -= price * quantity;
    },
    increase: (state, action) => {
      const cartItem = state.cartItems.find(
        (item) => item._id === action.payload._id
      );
      if (cartItem) {
        cartItem.quantity += 1;
        state.total += Number(cartItem.price) || 0;
      }
    },
    decrease: (state, action) => {
      const cartItem = state.cartItems.find(
        (item) => item._id === action.payload._id
      );
      if (cartItem) {
        cartItem.quantity -= 1;
        if (cartItem.quantity === 0) {
          state.cartItems = state.cartItems.filter(
            (item) => item._id !== action.payload._id
          );
        }
        state.total -= Number(cartItem.price) || 0;
      }
    },
    reset: (state) => {
      state.cartItems = [];
      state.total = 0;
    },
  },
});

export const { addProduct, deleteCart, increase, decrease, reset } =
  cartSlice.actions;

export default cartSlice.reducer;