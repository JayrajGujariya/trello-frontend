import { createSlice } from "@reduxjs/toolkit";

const formStateSlice=createSlice({
    name:'formstate',
    initialState:{
        state:false
    },
    reducers:{
        openForm:(current_state)=>{
            current_state.state=true;
        },
        closeForm:(current_state)=>{
            current_state.state=false;
        }
    }
})

export const {openForm,closeForm}=formStateSlice.actions;
export default formStateSlice.reducer;