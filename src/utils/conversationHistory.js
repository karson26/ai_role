let conversationHistory = [];

export const addConversationRecord = (record) => {
  conversationHistory.push(record);
};

export const clearConversationHistory = () => {
  conversationHistory = [];
};

export const getConversationHistory = () => {
  return conversationHistory;
};
