import daysjs from "dayjs";

export function isExpired(dateExpiration: string, days: number = 14) {
  return daysjs(new Date()).diff(new Date(dateExpiration), "day") > days;
}
