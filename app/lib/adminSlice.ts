import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/interfaces/home";

const STORAGE_KEY = "admin_profile";

function saveAdminToLocalStorage(data: User) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch { }
}

function loadAdminFromLocalStorage(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as User;
  } catch { }
  return null;
}

interface AdminState {
  data: User | null;
  loading: boolean;
  error: string | null;
  saving: boolean;
  saveError: string | null;
}

const initialState: AdminState = {
  data: null,
  loading: false,
  error: null,
  saving: false,
  saveError: null,
};

export const fetchAdmin = createAsyncThunk("admin/fetch", async () => {
  const res = await fetch("https://dummyjson.com/users/1");
  const data = (await res.json()) as User;
  const saved = loadAdminFromLocalStorage();
  if (saved) {
    return { ...data, ...saved } as User;
  }
  return data;
});

export const updateAdmin = createAsyncThunk(
  "admin/update",
  async (body: { firstName: string; lastName: string; email: string; phone: string; address: string; image?: string }) => {
    const res = await fetch("https://dummyjson.com/users/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await res.json()) as User;
    return data;
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    setAdminImage(state, action: PayloadAction<string>) {
      if (state.data) {
        state.data.image = action.payload;
        saveAdminToLocalStorage(state.data);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAdmin.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch admin data";
      })
      .addCase(updateAdmin.pending, (state) => {
        state.saving = true;
        state.saveError = null;
      })
      .addCase(updateAdmin.fulfilled, (state, action) => {
        state.saving = false;
        state.data = action.payload;
        saveAdminToLocalStorage(action.payload);
      })
      .addCase(updateAdmin.rejected, (state) => {
        state.saving = false;
        state.saveError = "Failed to save admin data";
      });
  },
});

export const { setAdminImage } = adminSlice.actions;
export default adminSlice.reducer;
