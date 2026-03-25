let previousResponseId = null;

export const updatePreviousResponseId = (id) => {
  previousResponseId = id;
};

export const clearPreviousResponseId = () => {
  previousResponseId = null;
};

export const getPreviousResponseId = () => {
  return previousResponseId;
};
