// app/features/accounts/accountSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface Account {
  id: string;
  name: string;
  type: 'Checking' | 'Savings' | 'Investment' | 'Credit';
  balance: number;
  accountNumber: string;
  currency: string;
  status: 'Active' | 'Inactive' | 'Closed';
}

interface AccountsState {
  accounts: Account[];
  loading: boolean;
  error: string | null;
}

const initialState: AccountsState = {
  accounts: [],
  loading: false,
  error: null,
};

export const fetchAccounts = createAsyncThunk(
  'accounts/fetchAccounts',
  async () => {
    // Mock API call
    const response = await new Promise<Account[]>(resolve =>
      setTimeout(() => resolve([
        {
          id: '1',
          name: 'Main Checking',
          type: 'Checking',
          balance: 12500.50,
          accountNumber: '****4582',
          currency: 'USD',
          status: 'Active'
        },
        {
          id: '2',
          name: 'Savings Account',
          type: 'Savings',
          balance: 35000.00,
          accountNumber: '****6721',
          currency: 'USD',
          status: 'Active'
        },
        {
          id: '3',
          name: 'Investment Portfolio',
          type: 'Investment',
          balance: 87500.75,
          accountNumber: '****9345',
          currency: 'USD',
          status: 'Active'
        }
      ]), 500)
    );
    return response;
  }
);

const accountsSlice = createSlice({
  name: 'accounts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAccounts.fulfilled, (state, action) => {
        state.loading = false;
        state.accounts = action.payload;
      })
      .addCase(fetchAccounts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch accounts';
      });
  }
});

export default accountsSlice.reducer;