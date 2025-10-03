import { configureStore } from "@reduxjs/toolkit"
import { productsApi } from "./api/products-api"
import cartReducer from "./features/cart/cart-slice"
import filtersReducer from "./features/filters/filters-slice"

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    filters: filtersReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(productsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
