function getReply(question) {
  const q = question.toLowerCase();

  if (q.includes("food")) {
    return "ITC on food is blocked.";
  }
  if (q.includes("mobile")) {
    return "ITC on mobile is partially allowed.";
  }
  if (q.includes("rent")) {
    return "ITC on rent is partially allowed.";
  }

  return "Please ask GST-related questions.";
}

module.exports = getReply;
