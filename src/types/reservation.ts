export interface Reservation {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

export type ReservationErrors = Partial<
  Record<keyof Reservation, string>
>;

export const initialReservation: Reservation = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  requests: "",
};