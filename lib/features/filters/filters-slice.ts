import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface FiltersState {
  category: string
  search: string
  priceRange: [number, number]
  sortBy: "price-asc" | "price-desc" | "rating" | "title"
}

const initialState: FiltersState = {
  category: "all",
  search: "",
  priceRange: [0, 2000],
  sortBy: "title",
}

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload
    },
    setSortBy: (state, action: PayloadAction<FiltersState["sortBy"]>) => {
      state.sortBy = action.payload
    },
    clearFilters: (state) => {
      state.category = "all"
      state.search = ""
      state.priceRange = [0, 2000]
      state.sortBy = "title"
    },
  },
})

export const { setCategory, setSearch, setPriceRange, setSortBy, clearFilters } = filtersSlice.actions
export default filtersSlice.reducer
