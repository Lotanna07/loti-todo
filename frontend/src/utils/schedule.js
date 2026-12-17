export const buildSchedule = (totalMinutes, focusMinutes, breakMinutes) => {
  if (totalMinutes <= 0) return [];
  if (breakMinutes <= 0) return [{ type: "focus", minutes: totalMinutes }];
  if (focusMinutes <= 0) return [];

  const segments = [];
  let remaining = totalMinutes;

  while (remaining > 0) {
    let focus = Math.min(focusMinutes, remaining);
    remaining -= focus;

    if (remaining <= breakMinutes) {
      focus += remaining;
      remaining = 0;
    }

    segments.push({ type: "focus", minutes: focus });

    if (remaining > 0) {
      segments.push({ type: "break", minutes: breakMinutes });
      remaining -= breakMinutes;
    }
  }

  return segments;
};
