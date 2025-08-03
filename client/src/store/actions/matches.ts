import { MatchesService } from '@/services';
import { createAsyncThunk } from '@reduxjs/toolkit';

import { getErrorMessage } from '@/utils/common.ts';

export const fetchMatches = createAsyncThunk('matches/fetchMatches', async (_, { rejectWithValue }) => {
  try {
    return await MatchesService.fetchAllMatches();
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});
