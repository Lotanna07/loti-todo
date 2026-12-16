export const buildSchedule = (totalMinutes, focusMinutes, breakMinutes) => {
  const segments = [];
  let remaining = totalMinutes;

  while (remaining > 0) {
    const focus = Math.min(focusMinutes, remaining);
    segments.push({ type: "focus", minutes: focus });
    remaining -= focus;

    if (remaining > breakMinutes) {
      segments.push({ type: "break", minutes: breakMinutes });
      remaining -= breakMinutes;
    }
  }

  return segments;
};

console.log(buildSchedule(120, 25, 5));
