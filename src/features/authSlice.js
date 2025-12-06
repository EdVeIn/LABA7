import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  loginRequest,
  registerRequest,
  getUserRequest,
  updateUserRequest,
} from '../api/api';

const AUTH_KEY = 'app.auth';

function saveAuthToStorage(authState) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(authState));
}

function loadAuthFromStorage() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// thunks
export const loginThunk = createAsyncThunk(
  'auth/login',
  async (data, { rejectWithValue }) => {
    try {
      const res = await loginRequest(data); // { user, token }
      return res;
    } catch (e) {
      return rejectWithValue(e.response?.data?.error || 'Ошибка логина');
    }
  }
);

export const registerThunk = createAsyncThunk(
  'auth/register',
  async (data, { rejectWithValue }) => {
    try {
      const res = await registerRequest(data);
      return res;
    } catch (e) {
      return rejectWithValue(e.response?.data?.error || 'Ошибка регистрации');
    }
  }
);

export const loadUserThunk = createAsyncThunk(
  'auth/loadUser',
  async (id, { rejectWithValue }) => {
    try {
      const user = await getUserRequest(id);
      return user;
    } catch (e) {
      return rejectWithValue('Ошибка загрузки профиля');
    }
  }
);

export const updateUserThunk = createAsyncThunk(
  'auth/updateUser',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const user = await updateUserRequest(id, data);
      return user;
    } catch (e) {
      return rejectWithValue('Ошибка обновления профиля');
    }
  }
);

const stored = loadAuthFromStorage();

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: stored?.user || null,
    token: stored?.token || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      saveAuthToStorage({ user: null, token: null });
    },
  },
  extraReducers: (builder) => {
    builder
      // login
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        saveAuthToStorage({ user: state.user, token: state.token });
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка логина';
      })
      // register
      .addCase(registerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        saveAuthToStorage({ user: state.user, token: state.token });
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка регистрации';
      })
      // loadUser
      .addCase(loadUserThunk.fulfilled, (state, action) => {
        if (state.user && state.user.id === action.payload.id) {
          state.user = action.payload;
          saveAuthToStorage({ user: state.user, token: state.token });
        }
      })
      // updateUser
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        if (state.user && state.user.id === action.payload.id) {
          state.user = action.payload;
          saveAuthToStorage({ user: state.user, token: state.token });
        }
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;