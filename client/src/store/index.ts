import matchesReducer from '@/store/reducers/matches';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    matches: matchesReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
