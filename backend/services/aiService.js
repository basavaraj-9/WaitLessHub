export const estimateWaitingTimeMinutes = ({ tokensAhead, averageConsultationTime }) => {
  const avg = Number(averageConsultationTime || process.env.DEFAULT_AVG_CONSULTATION_MINUTES || 15);
  const ahead = Number(tokensAhead || 0);
  return ahead * avg;
};

