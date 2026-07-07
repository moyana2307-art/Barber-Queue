export function addMinutesToTime(time12, minutes) {
  if (!time12) return time12;
  const match = time12.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return time12;
  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const ampm = match[3].toUpperCase();

  if (ampm === 'PM' && h !== 12) h += 12;
  if (ampm === 'AM' && h === 12) h = 0;

  const totalMinutes = h * 60 + m + minutes;
  let newH = Math.floor(totalMinutes / 60) % 24;
  const newM = totalMinutes % 60;

  const newAmpm = newH >= 12 ? 'PM' : 'AM';
  if (newH > 12) newH -= 12;
  if (newH === 0) newH = 12;

  return `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')} ${newAmpm}`;
}

export function formatCountdown(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function formatMinutes(minutes) {
  if (minutes < 1) return 'Less than a minute';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}
