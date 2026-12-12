import { createSlice } from "@reduxjs/toolkit";

export const themeSlice=createSlice({
    name:'Theme',
    initialState:{
        value:'light'
    },
    reducers:{
        changeThemeToLight:(state)=>{
            state.value='Light'
        },
        changeThemeToDark:(state)=>{
            state.value='Dark'
        },
        changeThemeToBrown:(state)=>{
            state.value='Brown'
        }
    }
})

export const {changeThemeToDark,changeThemeToLight,changeThemeToBrown}=themeSlice.actions
export default themeSlice.reducer