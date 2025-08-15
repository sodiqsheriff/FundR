import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export type TransactionStatus = "Processed" | "Failed";

export interface Transaction {
  amount: string;
  transactionId: string;
  transactionType: string;
  date: string;
  time: string;
  status: TransactionStatus;
}

export const fetchTransactions = createAsyncThunk(
  'transactions/fetchTransactions',
  async () => {
    // Mock API call
    const response = await new Promise<Transaction[]>(resolve =>
      setTimeout(() => resolve([
        {
          amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Processed",
        },
        {
        amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Failed",
        },
            {
          amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Processed",
        },
        {
        amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Failed",
        },
            {
          amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Processed",
        },
        {
        amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Failed",
        },
            {
          amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Processed",
        },
        {
        amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Failed",
        },
            {
          amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Processed",
        },
        {
        amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Failed",
        },
            {
          amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Processed",
        },
        {
        amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Failed",
        },
            {
          amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Processed",
        },
        {
        amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Failed",
        },
            {
          amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Processed",
        },
        {
        amount: "₦43,644",
          transactionId: "TR_8401857902",
          transactionType: "Transfer",
          date: "Feb 12, 2022",
          time: "10:30AM",
          status: "Failed",
        },
      ]), 500)
    );
    return response;
  }
);

const transactionSlice = createSlice({
  name: 'transactions',
  initialState: {
    data: [] as Transaction[],
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTransactions.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Error';
      });
  }
});

export default transactionSlice.reducer;