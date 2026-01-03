/**
 * SLA service
 * Determines whether a message has breached SLA
 */

// SLA duration in milliseconds (2 hours)
const SLA_LIMIT_MS = 2 * 60 * 60 * 1000;

/**
 * Check if SLA is breached for a message
 * @param {Object} message - MongoDB message document
 * @returns {Boolean}
 */
function checkSLA(message) {
  // Safety checks
  if (!message || !message.createdAt) {
    return false;
  }

  // Do not evaluate resolved messages
  if (message.resolvedAt) {
    return false;
  }

  const elapsedTime = Date.now() - new Date(message.createdAt).getTime();

  return elapsedTime > SLA_LIMIT_MS;
}

/**
 * (Optional utility) Get SLA remaining time in ms
 * Useful for UI timers or dashboards
 */
function getRemainingSLA(message) {
  if (!message || !message.createdAt) {
    return 0;
  }

  const elapsedTime = Date.now() - new Date(message.createdAt).getTime();
  return Math.max(SLA_LIMIT_MS - elapsedTime, 0);
}

module.exports = {
  checkSLA,
  getRemainingSLA
};
