const urgentKeywords = [
  "rejected",
  "loan",
  "disbursed",
  "approval",
  "salary delayed",
  "can't pay",
  "defaulted"
];

function calculateUrgency(text) {
  let score = 0;
  urgentKeywords.forEach(word => {
    if (text.toLowerCase().includes(word)) score += 2;
  });

  if (text.length > 120) score += 1;

  return score;
}

module.exports = { calculateUrgency };
