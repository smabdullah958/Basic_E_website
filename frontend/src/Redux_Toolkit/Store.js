import { configureStore } from '@reduxjs/toolkit'

import ButtonAndSignUpSlice from "./Slice/ButtonAndSignUpSlices"
import LogInSlice from "./Slice/LogInSlice"
import LogOutSlice from "./Slice/LogOutSlice"
import CheckLoginSlice from "./Slice/CheckLoginSlice"
import PostProductSlice from "./Slice/PostProductSlice"
import GetProductSlice from "./Slice/GetProductSlice"
import ComingSoonProductsSlice from "./Slice/ComingSoonProductSlice"
import AvailableProductSlice from "./Slice/AvailableProductSlice"
import DeleteProductSlice from "./Slice/DeleteProductSlice"
import UpdateProductSlice from "./Slice/UpdateProductSlice"
import SearchFormSlice from "./Slice/SearchFormSlice"

export const store = configureStore({
  reducer: {
    ButtonAndSignUpSlice:ButtonAndSignUpSlice,
    LogInSlice,
    LogOutSlice,
    CheckLoginSlice,
    PostProductSlice,
    GetProductSlice,
    ComingSoonProductsSlice,
    AvailableProductSlice,
    DeleteProductSlice,
    UpdateProductSlice,
    SearchFormSlice
  },
})