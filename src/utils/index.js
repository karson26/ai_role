import { callLLM, callLLMStream, handleStreamResponse } from './restapi';
import { speak, stopSpeech, isSpeaking, setSpeechRate, getSpeechRate, setSpeechPitch, getSpeechPitch, setSpeechVoice, getSpeechVoice, getAvailableVoices } from './speech';
import { MIC_ICON, SCENES, PERSONAS, addScene, deleteScene, updateScene, addPersona, deletePersona, updatePersona } from './constants';
import { startConversationTimer, stopConversationTimer, getConversationDuration, formatDuration } from './conversationTimer';
import { exportConversationHistory } from './exportUtils';

const utils = {
  callLLM,
  callLLMStream,
  handleStreamResponse,
  speak,
  stopSpeech,
  isSpeaking,
  setSpeechRate,
  getSpeechRate,
  setSpeechPitch,
  getSpeechPitch,
  setSpeechVoice,
  getSpeechVoice,
  getAvailableVoices,
  MIC_ICON,
  SCENES,
  PERSONAS,
  addScene,
  deleteScene,
  updateScene,
  addPersona,
  deletePersona,
  updatePersona,
  startConversationTimer,
  stopConversationTimer,
  getConversationDuration,
  formatDuration,
  exportConversationHistory,
};

export default utils;
