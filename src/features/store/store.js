import{ configureStore } from "@reduxjs/toolkit";
import controllerSliceReducer from "../slice/slice.js"


const store=configureStore({
    reducer:{
        commonData:controllerSliceReducer
    }
})

export default store