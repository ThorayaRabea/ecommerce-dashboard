import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Product, ProductsState, Category, Dimensions, Meta } from "@/interfaces/home";

const LS_KEY = "saved_products";



function normalizeProduct(raw: Partial<Product>): Product {
  return {
    id: raw.id ?? 0,
    title: raw.title ?? "",
    description: raw.description ?? "",
    category: raw.category ?? "",
    price: raw.price ?? 0,
    discountPercentage: raw.discountPercentage ?? 0,
    rating: raw.rating ?? 0,
    stock: raw.stock ?? 0,
    tags: raw.tags ?? [],
    brand: raw.brand ?? "",
    sku: raw.sku ?? "",
    weight: raw.weight ?? 0,
    dimensions: raw.dimensions ?? { width: 0, height: 0, depth: 0 },
    warrantyInformation: raw.warrantyInformation ?? "",
    shippingInformation: raw.shippingInformation ?? "",
    availabilityStatus: raw.availabilityStatus ?? "",
    reviews: raw.reviews ?? [],
    returnPolicy: raw.returnPolicy ?? "",
    minimumOrderQuantity: raw.minimumOrderQuantity ?? 0,
    meta: raw.meta ?? { barcode: "", createdAt: "", updatedAt: "", qrCode: "" },
    thumbnail: raw.thumbnail ?? "",
    images: raw.images ?? [],
  };
}

function loadSavedProducts(): Product[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LS_KEY);
    const saved: Product[] = raw ? (JSON.parse(raw) as Product[]) : [];
    if (saved.length === 0) return saved;
    const seen = new Set<number>();
    const result: Product[] = [];
    for (const p of saved) {
      if (seen.has(p.id)) continue;
      seen.add(p.id);
      result.push(normalizeProduct(p));
    }
    if (result.length !== saved.length) {
      localStorage.setItem(LS_KEY, JSON.stringify(result));
    }
    return result;
  } catch {
    return [];
  }
}

function saveProduct(product: Product) {
  const saved = loadSavedProducts().filter((p) => p.id !== product.id);
  saved.unshift(product);
  localStorage.setItem(LS_KEY, JSON.stringify(saved));
}

function removeSavedProduct(id: number) {
  const saved = loadSavedProducts().filter((p) => p.id !== id);
  localStorage.setItem(LS_KEY, JSON.stringify(saved));
}

let nextUserId = Date.now();

const initialState: ProductsState = {
  items: [],
  total: 0,
  productsLoaded: false,
  loading: false,
  error: null,
  singleProduct: null,
  singleLoading: false,
  singleError: null,
  searchResults: [],
  searchTotal: 0,
  searchLoading: false,
  sortBy: "",
  sortOrder: "asc",
  categories: [],
  categoriesLoading: false,
  categoryList: [],
  categoryListLoading: false,
  categoryProducts: [],
  categoryProductsTotal: 0,
  categoryProductsLoading: false,
};

export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  return data;
});

export const fetchProductsBySearch = createAsyncThunk(
  "products/search",
  async (query: string) => {
    const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
    const data = await res.json();
    return data;
  }
);

export const fetchSortedProducts = createAsyncThunk(
  "products/fetchSorted",
  async ({ sortBy, order }: { sortBy: string; order: string }) => {
    const res = await fetch(
      `https://dummyjson.com/products?sortBy=${sortBy}&order=${order}`
    );
    const data = await res.json();
    return data;
  }
);

export const fetchSingleProduct = createAsyncThunk(
  "products/fetchSingle",
  async (id: number) => {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await res.json();
    return data as Product;
  }
);

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async () => {
    const res = await fetch("https://dummyjson.com/products/categories");
    const data = await res.json();
    return data as Category[];
  }
);

export const fetchCategoryList = createAsyncThunk(
  "products/fetchCategoryList",
  async () => {
    const res = await fetch("https://dummyjson.com/products/category-list");
    const data = await res.json();
    return data as string[];
  }
);

export const fetchProductsByCategory = createAsyncThunk(
  "products/fetchByCategory",
  async (category: string) => {
    const res = await fetch(`https://dummyjson.com/products/category/${category}`);
    const data = await res.json();
    return data;
  }
);

export const addProduct = createAsyncThunk(
  "products/add",
  async (product: Record<string, unknown>) => {
    const res = await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    const data = await res.json();
    return data as Product;
  }
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, product }: { id: number; product: Record<string, unknown> }) => {
    try {
      await fetch(`https://dummyjson.com/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
    } catch {
      // API call may fail for user-added products — that's fine
    }
    return { id, changes: product as Partial<Product> };
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id: number) => {
    try {
      await fetch(`https://dummyjson.com/products/${id}`, { method: "DELETE" });
    } catch {
      // API call may fail for user-added products (non-existent on dummyjson) — that's fine
    }
    return id;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSortParams(state, action) {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.order;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.productsLoaded = true;
        const saved = loadSavedProducts();
        const savedIds = new Set(saved.map((p) => p.id));
        const apiProducts = (action.payload?.products ?? []).filter(
          (p: Product) => !savedIds.has(p.id)
        );
        state.items = [...saved, ...apiProducts];
        state.total = (action.payload?.total ?? 0) + saved.length;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch products";
      })
      .addCase(fetchProductsBySearch.pending, (state) => {
        state.searchLoading = true;
      })
      .addCase(fetchProductsBySearch.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload?.products ?? [];
        state.searchTotal = action.payload?.total ?? 0;
      })
      .addCase(fetchProductsBySearch.rejected, (state) => {
        state.searchLoading = false;
        state.searchResults = [];
        state.searchTotal = 0;
      })
      .addCase(fetchSortedProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSortedProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.productsLoaded = true;
        const saved = loadSavedProducts();
        const savedIds = new Set(saved.map((p) => p.id));
        const apiProducts = (action.payload?.products ?? []).filter(
          (p: Product) => !savedIds.has(p.id)
        );
        state.items = [...saved, ...apiProducts];
        state.total = (action.payload?.total ?? 0) + saved.length;
      })
      .addCase(fetchSortedProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch sorted products";
      })
      .addCase(fetchSingleProduct.pending, (state) => {
        state.singleLoading = true;
        state.singleError = null;
      })
      .addCase(fetchSingleProduct.fulfilled, (state, action) => {
        state.singleLoading = false;
        state.singleProduct = normalizeProduct(action.payload);
      })
      .addCase(fetchSingleProduct.rejected, (state) => {
        state.singleLoading = false;
        state.singleError = "Failed to fetch product";
      })
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesLoading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.categoriesLoading = false;
      })
      .addCase(fetchCategoryList.pending, (state) => {
        state.categoryListLoading = true;
      })
      .addCase(fetchCategoryList.fulfilled, (state, action) => {
        state.categoryListLoading = false;
        state.categoryList = action.payload;
      })
      .addCase(fetchCategoryList.rejected, (state) => {
        state.categoryListLoading = false;
      })
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.categoryProductsLoading = true;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.categoryProductsLoading = false;
        state.categoryProducts = action.payload?.products ?? [];
        state.categoryProductsTotal = action.payload?.total ?? 0;
      })
      .addCase(fetchProductsByCategory.rejected, (state) => {
        state.categoryProductsLoading = false;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        const product: Product = { ...normalizeProduct(action.payload), id: nextUserId++ };
        state.items.unshift(product);
        state.total = state.items.length;
        saveProduct(product);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const { id, changes } = action.payload;
        const idx = state.items.findIndex((p) => p.id === id);
        if (idx !== -1) {
          state.items[idx] = normalizeProduct({
            ...state.items[idx],
            ...changes,
            dimensions: { ...state.items[idx].dimensions, ...(changes.dimensions as Dimensions || {}) },
            meta: { ...state.items[idx].meta, ...(changes.meta as Meta || {}) },
          });
          saveProduct(state.items[idx]);
        }
        if (state.singleProduct?.id === id && idx !== -1) {
          state.singleProduct = state.items[idx];
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        const id = action.payload;
        state.items = state.items.filter((p) => p.id !== id);
        state.total = state.items.length;
        if (state.singleProduct?.id === id) {
          state.singleProduct = null;
        }
        removeSavedProduct(id);
      });
  },
});

export const { setSortParams } = productsSlice.actions;
export default productsSlice.reducer;
