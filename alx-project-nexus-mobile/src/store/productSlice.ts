import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../types/product";
import { fetchProducts } from "../services/productService";

/* ================================
   STATE TYPE
================================ */

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  search: string;
  category: string;
  sort: "asc" | "desc" | null;
}

/* ================================
   INITIAL STATE
================================ */

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
  search: "",
  category: "all",
  sort: null,
};

/* ================================
   ASYNC THUNK (API CALL)
================================ */

export const loadProducts = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>("products/load", async (_, { rejectWithValue }) => {
  try {
    const data = await fetchProducts();
    return data;
  } catch (error) {
    return rejectWithValue("Failed to fetch products");
  }
});

/* ================================
   SLICE
================================ */

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },

    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },

    setSort: (state, action: PayloadAction<"asc" | "desc" | null>) => {
      state.sort = action.payload;
    },

    clearFilters: (state) => {
      state.search = "";
      state.category = "all";
      state.sort = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        loadProducts.fulfilled,
        (state, action: PayloadAction<Product[]>) => {
          state.loading = false;
          state.products = action.payload;
        },
      )

      .addCase(loadProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

/* ================================
   EXPORTS
================================ */

export const { setSearch, setCategory, setSort, clearFilters } =
  productSlice.actions;

export default productSlice.reducer;
