let conversationStartTime = null;
let conversationDuration = 0;

export const startConversationTimer = () => {
  conversationStartTime = Date.now();
  conversationDuration = 0;
};

export const stopConversationTimer = () => {
  if (conversationStartTime) {
    conversationDuration = Date.now() - conversationStartTime;
    conversationStartTime = null;
  }
  return conversationDuration;
};

export const getConversationDuration = () => {
  return conversationDuration;
};

export const formatDuration = (milliseconds) => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}分${seconds}秒`;
};