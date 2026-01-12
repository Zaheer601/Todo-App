import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slices.js/authSlice";

export const store = configureStore({
    reducer:{
auth:authReducer
    },
})