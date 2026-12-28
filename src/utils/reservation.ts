import type {
  Reservation,
  ReservationErrors,
} from "../types/reservation";

// Get today's date in the cafe's local timezone.
export function getToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

// Generate 30-minute reservation slots.
// Cafe opens at 8 AM and closes at 10 PM.
// Last reservation is at 9 PM.
export function generateTimeSlots(): string[] {
  const slots: string[] = [];

  for (let minutes = 480; minutes <= 1260; minutes += 30) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    slots.push(
      `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`
    );
  }

  return slots;
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return `${displayHours}:${String(minutes).padStart(2, "0")} ${period}`;
}

export function isPastSlot(
  date: string,
  time: string
): boolean {
  if (!date || !time) return false;

  const reservationDate = new Date(
    `${date}T${time}:00+05:30`
  );

  return reservationDate.getTime() <= Date.now();
}

export function validateReservation(
  data: Reservation
): ReservationErrors {
  const errors: ReservationErrors = {};

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const cleanPhone = data.phone.replace(/[\s()-]/g, "");

  if (!/^(?:\+91)?[6-9]\d{9}$/.test(cleanPhone)) {
    errors.phone = "Please enter a valid Indian mobile number.";
  }

  if (!data.date) {
    errors.date = "Please select a date.";
  } else if (data.date < getToday()) {
    errors.date = "Please select today or a future date.";
  }

  if (!generateTimeSlots().includes(data.time)) {
    errors.time = "Please select a valid reservation time.";
  } else if (isPastSlot(data.date, data.time)) {
    errors.time = "Please select a future time.";
  }

  const guests = Number(data.guests);

  if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
    errors.guests = "Please select between 1 and 8 guests.";
  }

  if (data.requests.length > 500) {
    errors.requests = "Please keep requests under 500 characters.";
  }

  return errors;
}