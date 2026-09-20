export const dateTime = (at) =>
  at === null
    ? "-"
    : new Intl.DateTimeFormat("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jerusalem",
      }).format(at);

export const shekels = (agorot) => `₪${(agorot / 100).toFixed(2)}`;
