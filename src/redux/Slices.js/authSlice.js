import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    isAuth: false,
}
 

export const authSlice = createSlice({
    name: 'Auth',
    initialState,
    reducers:{
signup(state,action){
state.user = action.payload
state.isAuth = true
localStorage.setItem('user', JSON.stringify(action.payload))
},
login(state, action){
    state.user = action.payload
    state.isAuth = true
    localStorage.setItem('isAuth', "true")
},
logout(state,action){
    state.user = null
    state.isAuth = false
    localStorage.clear()
}
    }
});



export const {signup, login, logout} = authSlice.actions;
export default authSlice.reducer