import { createSlice } from '@reduxjs/toolkit';

import { fetchMatches } from '@/store/actions/matches.ts';

import type { Match } from '@/types';

export interface MatchState {
  data: Match[];
  error: string | null;
  loading: boolean;
}

const initialState: MatchState = {
  data: [],
  error: null,
  loading: false
};

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchMatches.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchMatches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export default matchesSlice.reducer;
