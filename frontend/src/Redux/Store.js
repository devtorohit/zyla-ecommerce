import { configureStore } from "@reduxjs/toolkit";
import categoryureducer from './Feature/Catgeory/CategoryFilterSlice';

const categorytore = configureStore({
   reducer:{
      categoryFilter:categoryureducer
   }
})

export default categorytore