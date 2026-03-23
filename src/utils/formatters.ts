import { format } from "date-fns";

export const formatDate = (date: any) => {
  if (!date) return "N/A";
  try {
    const d = date.toDate ? date.toDate() : new Date(date);
    return format(d, "dd MMM yyyy");
  } catch (e) {
    return "Invalid Date";
  }
};

export const formatTime = (date: any) => {
  if (!date) return "N/A";
  try {
    const d = date.toDate ? date.toDate() : new Date(date);
    return format(d, "HH:mm");
  } catch (e) {
    return "Invalid Time";
  }
};

export const getScoreColor = (score: number) => {
  if (score >= 70) return "text-success";
  if (score >= 50) return "text-warning";
  return "text-danger";
};

export const getScoreBg = (score: number) => {
  if (score >= 70) return "bg-success/10 text-success";
  if (score >= 50) return "bg-warning/10 text-warning";
  return "bg-danger/10 text-danger";
};
