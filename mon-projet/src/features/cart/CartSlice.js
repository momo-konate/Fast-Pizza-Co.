import { createSlice } from '@reduxjs/toolkit';

const initialeState = {
  items: [],
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: initialeState,
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      state.items.push({
        ...item,
        pizzaId: item.id, // ← ajoute pizzaId
        totalPrice: item.unitPrice * item.quantity, // ← ajoute totalPrice
      });
      state.totalPrice += item.unitPrice * item.quantity; // ← multiplie par quantity
    },
    removeItem: (state, action) => {
      const itemId = action.payload;
      const itemToRemove = state.items.find((item) => item.id === itemId);
      if (itemToRemove) {
        state.totalPrice -= itemToRemove.unitPrice * itemToRemove.quantity;
        state.items = state.items.filter((item) => item.id !== itemId);
      }
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
        state.totalPrice += item.unitPrice;
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.quantity -= 1;
        state.totalPrice -= item.unitPrice;

        if (item.quantity === 0) {
          state.items = state.items.filter((i) => i.id !== action.payload);
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
    },
  },
});
export const {
  addItem,
  removeItem,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
} = cartSlice.actions;
export default cartSlice.reducer;

export const getTotalCartPrice = (state) =>
  state.cart.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
export const getTotalCartItems = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const getCartItems = (state) => state.cart.items;
export const getCurrentQuantity = (id) => (state) =>
  state.cart.items.find((item) => item.id === id)?.quantity ?? 0;
export const getCart = (state) => state.cart.items;
