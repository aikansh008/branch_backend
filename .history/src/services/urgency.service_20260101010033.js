// Keyword groups with weights
const keywordGroups = {
  critical: ["rejected", "declined", "defaulted"],
  high: ["loan", "disbursed", "approval", "pending"],
  medium: ["salary delayed", "can't pay"],
  low: ["account", "update", "profile"]
};

// Negative sentiment indicators
const negativeSentimentWords = [
  "angry",
  "frustrated",
  "worst",
  "terrible",
  "complaint",
  "helpless",
  "urgent"
];

/**
 * Calculates urgency score using:
 * - weighted keywords
 * - negative sentiment
 * - message length
 */
function calculateUrgency(text) {
  let score = 0;
  const lowerText = text.toLowerCase();

  // Keyword-based scoring
  Object.entries(keywordGroups).forEach(([level, words]) => {
    words.forEach((word) => {
      if (lowerText.includes(word)) {
        if (level === "critical") score += 3;
        else if (level === "high") score += 2;
        else score += 1;
      }
    });
  });

  // Sentiment boost
  negativeSentimentWords.forEach((word) => {
    if (lowerText.includes(word)) score += 1;
  });

  // Long frustrated messages
  if (text.length > 150) score += 1;

  // Cap score to avoid runaway values
  return Math.min(score, 10);
}

/**
 * YOUR priority mapping (unchanged)
 */
function getPriority(score) {
  if (score >= 6) return "critical";
  if (score >= 4) return "high";
  if (score >= 2) return "medium";
  return "low";
}

module.exports = {
  calculateUrgency,
  getPriority
};
