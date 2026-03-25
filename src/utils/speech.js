let utteranceRef = null;
let defaultRate = 1;
let defaultPitch = 1;
let defaultVoice = null;

export const setSpeechRate = (rate) => {
  defaultRate = rate;
};

export const getSpeechRate = () => {
  return defaultRate;
};

export const setSpeechPitch = (pitch) => {
  defaultPitch = pitch;
};

export const getSpeechPitch = () => {
  return defaultPitch;
};

export const setSpeechVoice = (voice) => {
  defaultVoice = voice;
};

export const getSpeechVoice = () => {
  return defaultVoice;
};

export const getAvailableVoices = () => {
  return window.speechSynthesis.getVoices();
};

export const speak = (text, onStart, onEnd, onError) => {
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = defaultRate;
  utterance.pitch = defaultPitch;
  
  if (defaultVoice) {
    utterance.voice = defaultVoice;
  }
  
  if (onStart) {
    utterance.onstart = () => onStart();
  }
  
  if (onEnd) {
    utterance.onend = () => onEnd();
  }
  
  if (onError) {
    utterance.onerror = () => onError();
  }
  
  utteranceRef = utterance;
  window.speechSynthesis.speak(utterance);
  
  return utterance;
};

export const stopSpeech = () => {
  window.speechSynthesis.cancel();
  utteranceRef = null;
};

export const isSpeaking = () => {
  return window.speechSynthesis.speaking;
};
