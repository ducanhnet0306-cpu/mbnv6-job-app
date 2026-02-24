const parseDateTime = (str: string) => {
  const [datePart, timePart = '00:00'] = str.trim().split(' ');
  const [day, month, year] = datePart.split('/').map(Number);
  const [hour = 0, minute = 0] = timePart.split(':').map(Number);
  return new Date(year, month - 1, day, hour, minute, 0, 0);
};

const isInRange = (startStr: string, endStr: string, target = new Date()) => {
  const start = parseDateTime(startStr).getTime();
  const end = parseDateTime(endStr).getTime();
  const time = target.getTime();
  return time >= start && time < end;
};

export const isDateHasReward = isInRange('26/02/2026', '27/02/2026');
