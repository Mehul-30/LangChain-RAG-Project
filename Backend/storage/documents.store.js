// Simple in-memory document store

const documents = [];

/**
 * Add a document
 * @param {Object} doc
 */
const addDocument = (doc) => {
  documents.push(doc);
};

/**
 * Get all documents
 */
const getDocuments = () => {
  return documents;
};

/**
 * Clear all documents (optional)
 */
const clearDocuments = () => {
  documents.length = 0;
};

module.exports = {
  addDocument,
  getDocuments,
  clearDocuments,
};
