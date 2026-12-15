import { seatType } from "./interface";

export const SEAT_PRICE = 3000;
export const SHOWTIMES = ["14:00", "17:30", "20:00"];
export const CINEMA_NAME = "Canal Olympia Rebero";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Local yyyy-mm-dd for a Date. */
export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const fromISODate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const todayISO = () => toISODate(new Date());

/** The next `count` days starting today, for the date picker. */
export const upcomingDays = (count = 7) =>
  Array.from({ length: count }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      iso: toISODate(d),
      day: i === 0 ? "Today" : DAY_NAMES[d.getDay()],
      date: String(d.getDate()),
    };
  });

/** "Thursday 18 December 2025" */
export const formatLongDate = (iso: string) => {
  const d = fromISODate(iso);
  const weekday = d.toLocaleDateString("en-US", { weekday: "long" });
  return `${weekday} ${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
};

/** "Dec 19, 2025" */
export const formatShortDate = (iso: string) => {
  const d = fromISODate(iso);
  return `${MONTH_NAMES[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${d.getFullYear()}`;
};

/** "20:00" -> "8:00 PM" */
export const formatTime = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${pad(m)} ${suffix}`;
};

export const formatRwf = (amount: number) =>
  `${amount.toLocaleString("en-US")} Rwf`;

/** True when the showing has already started. */
export const isPast = (date: string, time: string) => {
  const [h, m] = time.split(":").map(Number);
  const d = fromISODate(date);
  d.setHours(h, m, 0, 0);
  return d.getTime() < Date.now();
};

// Small deterministic PRNG so a showing always has the same taken seats.
const seededRandom = (seedText: string) => {
  let seed = 0;
  for (let i = 0; i < seedText.length; i++) {
    seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
  }
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
const SEATS_PER_ROW = 10;

/**
 * Seat map for one showing. Seats taken by other people are random but
 * stable per showing; seats on tickets the user already bought are taken too.
 */
export const buildSeatMap = (
  showingKey: string,
  bookedSeats: string[] = [],
): seatType[] => {
  const random = seededRandom(showingKey);
  return ROWS.flatMap((row) =>
    Array.from({ length: SEATS_PER_ROW }).map((_, i) => {
      const number = `${row}${i + 1}`;
      return {
        id: number,
        number,
        isAvailable: random() > 0.3 && !bookedSeats.includes(number),
      };
    }),
  );
};
