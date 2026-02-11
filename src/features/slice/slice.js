import { createSlice }from "@reduxjs/toolkit"

const initialState={
    data:{
        login : {},
  billrecharge : {},
  travelbooking : {},
  restaurants : {},
  movieslist: {}
    }
}

const controllerSlice=createSlice({
    name:'controllerSlice',
    initialState,
    reducers:{
           updatePageData: (state, action) => {
            state.data[action.payload.page] = action.payload.data;
        },
    //        increment: (state) => {
    //   state.value += 1
    // },
    //        decrement: (state) => {
    //   state.value -= 1
    // },
    }
})

export const {updatePageData} = controllerSlice.actions;
export default controllerSlice.reducer;