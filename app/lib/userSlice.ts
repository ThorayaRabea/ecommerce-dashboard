import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { User, UsersState } from "@/interfaces/home";

const initialState: UsersState = {
  users: [],
  total: 0,
  skip: 0,
  limit: 30,
  loading: false,
  error: null,
  singleUser: null,
  singleLoading: false,
  singleError: null,
  searchResults: [],
  searchTotal: 0,
  searchLoading: false,
};

export const fetchUsers = createAsyncThunk(
  "users/fetchAll",
  async (params: { skip?: number; limit?: number } | undefined) => {
    const { skip, limit } = params ?? {};
    const searchParams = new URLSearchParams();
    if (skip !== undefined) searchParams.set("skip", String(skip));
    if (limit !== undefined) searchParams.set("limit", String(limit));
    const qs = searchParams.toString();
    const res = await fetch(`https://dummyjson.com/users${qs ? `?${qs}` : ""}`);
    const data = await res.json();
    return data as { users: User[]; total: number; skip: number; limit: number };
  }
);

export const fetchSingleUser = createAsyncThunk(
  "users/fetchSingle",
  async (id: number) => {
    const res = await fetch(`https://dummyjson.com/users/${id}`);
    const data = await res.json();
    return data as User;
  }
);

export const searchUsers = createAsyncThunk(
  "users/search",
  async (query: string) => {
    const res = await fetch(`https://dummyjson.com/users/search?q=${query}`);
    const data = await res.json();
    return data as { users: User[]; total: number; skip: number; limit: number };
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUserRole(state, action: PayloadAction<{ userId: number; role: string }>) {
      const user = state.users.find((u) => u.id === action.payload.userId);
      if (user) {
        user.role = action.payload.role;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.users;
        state.total = action.payload.total;
        state.skip = action.payload.skip;
        state.limit = action.payload.limit;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch users";
      })
      .addCase(fetchSingleUser.pending, (state) => {
        state.singleLoading = true;
        state.singleError = null;
        state.singleUser = null;
      })
      .addCase(fetchSingleUser.fulfilled, (state, action) => {
        state.singleLoading = false;
        state.singleUser = action.payload;
      })
      .addCase(fetchSingleUser.rejected, (state) => {
        state.singleLoading = false;
        state.singleError = "Failed to fetch user";
      })
      .addCase(searchUsers.pending, (state) => {
        state.searchLoading = true;
      })
      .addCase(searchUsers.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload.users;
        state.searchTotal = action.payload.total;
      })
      .addCase(searchUsers.rejected, (state) => {
        state.searchLoading = false;
        state.searchResults = [];
        state.searchTotal = 0;
      });
  },
});

export const { setUserRole } = usersSlice.actions;
export default usersSlice.reducer;
