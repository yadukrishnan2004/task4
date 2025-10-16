import { createSlice } from "@reduxjs/toolkit";

const counterslice=createSlice({
    name:'counter',
    initialState:{
        num:0
    },
    reducers:{
        increment(state){
            state.num+=1;
        },
        decrement(state){
            state.num-=1;
        },
        reset(state){
            state.num=0;
        }
    }

})
export const{increment,decrement,reset}=counterslice.actions;
export default counterslice.reducer