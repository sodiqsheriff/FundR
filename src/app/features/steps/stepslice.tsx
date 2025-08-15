import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface Step {
  title: string;
  description: string;
  completed: boolean;
  action: string;
}

interface StepsState {
  steps: Step[];
  loading: boolean;
  error: string | null;
  progress: number;
}

const initialState: StepsState = {
  steps: [],
  loading: false,
  error: null,
  progress: 0,
};

// Mock API function
const fetchSteps = async (): Promise<Step[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          title: "Create Your Account",
          description: "Set up your Fundr profile in just 2 minutes",
          completed: true,
          action: "Complete",
        },
        // ... other steps
      ]);
    }, 1000);
  });
};

export const getSteps = createAsyncThunk(
  'steps/fetchSteps', 
  async () => {
    return await fetchSteps();
  }
);

const stepsSlice = createSlice({
  name: 'steps',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSteps.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSteps.fulfilled, (state, action) => {
        state.loading = false;
        state.steps = action.payload;
        const completedCount = action.payload.filter(step => step.completed).length;
        state.progress = Math.round((completedCount / action.payload.length) * 100);
      })
      .addCase(getSteps.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch steps';
      });
  },
});

export default stepsSlice.reducer;