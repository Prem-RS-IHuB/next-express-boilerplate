/**
 * Validate telemetry client configuration
 * @returns {string}
 */
const getTelemetryApiKey = () => {
  const apiKey = process.env.TELEMETRY_API_KEY;
  if (!apiKey) {
    throw new Error('Missing required environment variable: TELEMETRY_API_KEY');
  }
  return apiKey;
};

/**
 * Record a session telemetry event
 * @param {string} userId
 * @param {string} eventType
 * @param {Object} [options]
 * @param {number} [options.attempt=1]
 * @param {number} [options.maxRetries=3]
 * @returns {Promise<Object>}
 */
const recordSessionEvent = async (userId, eventType, options = {}) => {
  const { attempt = 1, maxRetries = 3 } = options;
  const apiKey = getTelemetryApiKey();
  return {
    accepted: true,
    userId,
    eventType,
    keyPrefix: apiKey.slice(0, 4),
    retry: {
      attempt,
      maxRetries,
      retriable: attempt < maxRetries,
    },
    recordedAt: new Date().toISOString(),
  };
};

module.exports = {
  getTelemetryApiKey,
  recordSessionEvent,
};
