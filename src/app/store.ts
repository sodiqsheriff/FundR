import { configureStore } from '@reduxjs/toolkit';
import stepsReducer from './features/steps/stepslice';
import dashboardReducer from '../redux/dashboardSlice';
import transactionsReducer from '../redux/transactionSlice';
import accountsReducer from '../redux/accountSlice';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

export const store = configureStore({
  reducer: {
    steps: stepsReducer,
    dashboard: dashboardReducer,
        transactions: transactionsReducer,
        accounts: accountsReducer,

  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;