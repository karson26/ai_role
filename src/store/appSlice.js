import { createSlice } from '@reduxjs/toolkit';
import { scenes, personas } from '../utils/constants';

const initialState = {
  // App state
  loading: false,
  
  // Conversation state
  scene: scenes[0],
  persona: personas[0],
  started: false,
  reasoning: [],
  responseMsg: [],
  feedback: null,
  isListening: false,
  speakingIndex: null,
  transcript: '',
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    // App actions
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Conversation actions
    setScene: (state, action) => {
      state.scene = action.payload;
    },
    setPersona: (state, action) => {
      state.persona = action.payload;
    },
    setStarted: (state, action) => {
      state.started = action.payload;
    },
    addReasoning: (state, action) => {
      state.reasoning.push(action.payload);
    },
    addMessage: (state, action) => {
      state.responseMsg.push(action.payload);
    },
    updateMessage: (state, action) => {
      const { index, text } = action.payload;
      if (state.responseMsg[index]) {
        state.responseMsg[index].text = text;
      }
    },
    clearReasoning: (state) => {
      state.reasoning = [];
      state.responseMsg = [];
    },
    setFeedback: (state, action) => {
      state.feedback = action.payload;
    },
    setIsListening: (state, action) => {
      state.isListening = action.payload;
    },
    setSpeakingIndex: (state, action) => {
      state.speakingIndex = action.payload;
    },
    setTranscript: (state, action) => {
      state.transcript = action.payload;
    },
  },
});

export const { 
  setLoading,
  setScene,
  setPersona,
  setStarted,
  addReasoning,
  clearReasoning,
  setFeedback,
  setIsListening,
  addMessage,
  updateMessage,
  setSpeakingIndex,
  setTranscript
} = appSlice.actions;

export default appSlice.reducer;
