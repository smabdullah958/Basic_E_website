import { configureStore } from '@reduxjs/toolkit'

import ButtonAndSignUpSlice from "./Slice/ButtonAndSignUpSlices"
import LogInSlice from "./Slice/LogInSlice"
import LogOutSlice from "./Slice/LogOutSlice"

export const store = configureStore({
  reducer: {
    ButtonAndSignUpSlice:ButtonAndSignUpSlice,
    LogInSlice,
    LogOutSlice
  },
})