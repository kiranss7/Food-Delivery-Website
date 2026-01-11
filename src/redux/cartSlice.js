import { createSlice } from '@reduxjs/toolkit';

const initialState = JSON.parse(localStorage.getItem('cart')) || [];

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        AddItem: (state, action) => {
            const existingItem = state.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                state.push({ ...action.payload, qty: 1 });
            }
            localStorage.setItem('cart', JSON.stringify(state));
        },
        RemoveItem: (state, action) => {
            const newState = state.filter((item) => item.id !== action.payload);
            localStorage.setItem('cart', JSON.stringify(newState));
            return newState;
        },
        IncrementQty: (state, action) => {
            const item = state.find(item => item.id === action.payload);
            if (item) {
                item.qty += 1;
                localStorage.setItem('cart', JSON.stringify(state));
            }
        },
        DecrementQty: (state, action) => {
            const item = state.find(item => item.id === action.payload);
            if (item && item.qty > 1) {
                item.qty -= 1;
                localStorage.setItem('cart', JSON.stringify(state));
            }
        },
        ClearCart: (state) => {
            localStorage.setItem('cart', JSON.stringify([]));
            return [];
        }
    }
});

export const { AddItem, RemoveItem, IncrementQty, DecrementQty, ClearCart } = cartSlice.actions;
export default cartSlice.reducer;
