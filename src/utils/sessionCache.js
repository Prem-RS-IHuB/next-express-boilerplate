const cacheStore = new Map();

/**
 * Store a session entry in the local cache
 * @param {string} sessionId
 * @param {Object} payload
 */
const setSession = (sessionId, payload) => {
  cacheStore.set(sessionId, {
    ...payload,
    cachedAt: Date.now(),
  });
};

/**
 * Retrieve a session entry asynchronously within a latency threshold
 * @param {string} sessionId
 * @param {number} [timeoutMs=40]
 * @returns {Promise<Object|null>}
 */
const getSession = (sessionId, timeoutMs = 40) => {
  const jitterMs = 15 + Math.floor(Math.random() * 50);
  return new Promise((resolve, reject) => {
    let settled = false;
    const lookupTimer = setTimeout(() => {
      if (!settled) {
        settled = true;
        clearTimeout(timeoutTimer);
        resolve(cacheStore.get(sessionId) || null);
      }
    }, jitterMs);

    const timeoutTimer = setTimeout(() => {
      if (!settled) {
        settled = true;
        clearTimeout(lookupTimer);
        reject(new Error(`Session cache lookup timed out after ${timeoutMs}ms`));
      }
    }, timeoutMs);
  });
};

/**
 * Clear all cached session entries
 */
const clearSessions = () => {
  cacheStore.clear();
};

module.exports = {
  setSession,
  getSession,
  clearSessions,
};
