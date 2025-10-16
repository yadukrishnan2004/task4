

import { configureStore } from "@reduxjs/toolkit";
import counterslice from './useslice'

const store=configureStore({
    reducer:{
        counter:counterslice
    }
});
export default store;
